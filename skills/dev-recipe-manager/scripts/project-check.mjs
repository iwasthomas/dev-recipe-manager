#!/usr/bin/env node
// 프로젝트 규모 점검 (읽기 전용). 프로젝트 크기와 신호를 세어, 큐레이션 목록 중 추가할 도구를 알려 준다.
// 사용법: node project-check.mjs [프로젝트 경로]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const skipDirs = new Set([
  'node_modules', '.git', 'dist', 'build', 'out', '.next', '.nuxt', 'target', 'vendor',
  'coverage', '.venv', 'venv', '__pycache__', '.gradle', '.idea', 'Pods', 'DerivedData',
  '.hallmark', '.taste-skill', '.impeccable', '.ua', '.dev-recipe-manager',
  // 설치한 스킬은 프로젝트 소스가 아니다.
  '.claude', '.agents', '.codex',
]);
const backupDirPattern = /^backups?([-_.].*)?$/i;
const minifiedPattern = /\.min\.(js|css)$/i;
// 이 중 하나가 바로 아래에 있는 폴더는 독립된 프로젝트로 본다.
const projectMarkers = ['CLAUDE.md', 'AGENTS.md', '.claude', 'index.html'];
// 한 앱을 이루는 폴더 이름. 표식이 있어도 독립된 프로젝트로 보지 않는다.
const partDirPattern = /^(src|lib|tests?|e2e|docs?|public|static|assets|examples?|scripts|front-?end|back-?end|client|server|api|web)$/i;
const sourceExts = new Set([
  '.js', '.jsx', '.ts', '.tsx', '.mjs', '.cjs', '.vue', '.svelte', '.astro', '.html', '.css', '.scss',
  '.py', '.java', '.kt', '.kts', '.swift', '.go', '.rs', '.rb', '.php', '.cs', '.c', '.cpp', '.h', '.dart', '.sql',
]);
const uiExts = new Set(['.jsx', '.tsx', '.vue', '.svelte', '.astro', '.html', '.css', '.scss', '.swift', '.dart']);
const manifestNames = new Set([
  'package.json', 'pom.xml', 'build.gradle', 'build.gradle.kts', 'pyproject.toml', 'requirements.txt',
  'go.mod', 'Cargo.toml', 'composer.json', 'Gemfile', 'pubspec.yaml', 'Package.swift',
]);
// "author", "authors" 같은 메타데이터가 걸리지 않도록 auth는 단어 경계로만 찾는다.
const sensitivePattern = /(?<![a-z])auth(?![a-z])|passport|jsonwebtoken|\bjwt\b|oauth|bcrypt|argon2|clerk|lucia|spring-boot-starter-security|stripe|paypal|tosspayments|iamport|portone|multer|formidable|busboy|uploadthing|@aws-sdk\/client-s3/i;
const e2ePattern = /@playwright\/test|"playwright(-core)?"\s*:|cypress|webdriverio|selenium|detox|appium/i;
const maxReadBytes = 2 * 1024 * 1024;

const defaultThresholds = {
  serenaFiles: 150,
  serenaLines: 20000,
  understandFiles: 500,
  e2eUiFiles: 5,
  auditUiFiles: 30,
};

/**
 * 설정 파일을 찾는다. 프로젝트의 .dev-recipe-manager/preferences.md를 먼저 보고, 없으면 스킬 폴더의 user-preferences.md를 본다.
 * 플러그인 폴더는 버전마다 경로가 바뀌고 클라우드 세션에는 없으므로 프로젝트 파일이 우선이다.
 * @param {string} rootDir 프로젝트 경로
 * @param {string} skillDir 이 스킬 폴더
 * @returns {string | null} 찾은 파일 경로. 없으면 null
 */
function findPreferencesFile(rootDir, skillDir) {
  const candidates = [
    path.join(rootDir, '.dev-recipe-manager', 'preferences.md'),
    path.join(skillDir, 'user-preferences.md'),
  ];
  return candidates.find((file) => fs.statSync(file, { throwIfNoEntry: false })?.isFile()) ?? null;
}

/**
 * 설정 파일의 "- 키: 숫자" 줄로 기준값을 덮어쓴다.
 * @param {string | null} prefFile 설정 파일 경로
 * @returns {typeof defaultThresholds} 적용할 기준값
 */
function loadThresholds(prefFile) {
  const thresholds = { ...defaultThresholds };
  if (!prefFile) return thresholds;
  const text = fs.readFileSync(prefFile, 'utf8');
  for (const match of text.matchAll(/^-\s*(\w+):\s*(\d+)\s*$/gm)) {
    if (match[1] in thresholds) thresholds[match[1]] = Number(match[2]);
  }
  return thresholds;
}

/**
 * 프로젝트 폴더를 돌며 파일 수, 줄 수, 매니페스트, 신호를 센다.
 * @param {string} rootDir 프로젝트 경로
 * @returns {{sourceFiles:number, sourceLines:number, uiFiles:number, manifests:string[], sensitiveHits:Set<string>, hasE2e:boolean}} 집계 결과
 */
function scanProject(rootDir) {
  const stats = { sourceFiles: 0, sourceLines: 0, uiFiles: 0, manifests: [], sensitiveHits: new Set(), hasE2e: false };
  const stack = [rootDir];
  while (stack.length > 0) {
    const currentDir = stack.pop();
    let entries;
    try {
      entries = fs.readdirSync(currentDir, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name);
      if (entry.isDirectory()) {
        if (/^(e2e|cypress|playwright)$/i.test(entry.name)) stats.hasE2e = true;
        if (!skipDirs.has(entry.name) && !backupDirPattern.test(entry.name)) stack.push(fullPath);
        continue;
      }
      if (!entry.isFile()) continue;
      if (manifestNames.has(entry.name)) {
        stats.manifests.push(path.relative(rootDir, fullPath) || entry.name);
        checkManifest(fullPath, stats);
      }
      const ext = path.extname(entry.name).toLowerCase();
      if (!sourceExts.has(ext) || minifiedPattern.test(entry.name)) continue;
      stats.sourceFiles += 1;
      if (uiExts.has(ext)) stats.uiFiles += 1;
      stats.sourceLines += countLines(fullPath);
    }
  }
  return stats;
}

/**
 * 매니페스트 내용에서 민감 기능과 E2E 도구 신호를 찾는다.
 * @param {string} file 매니페스트 경로
 * @param {{sensitiveHits:Set<string>, hasE2e:boolean}} stats 갱신할 집계 결과
 */
function checkManifest(file, stats) {
  let text;
  try {
    text = fs.readFileSync(file, 'utf8');
  } catch {
    return;
  }
  for (const line of text.split(/\r?\n/)) {
    for (const hit of line.matchAll(new RegExp(sensitivePattern.source, 'gi'))) {
      stats.sensitiveHits.add(hit[0].toLowerCase());
    }
    if (e2ePattern.test(line)) stats.hasE2e = true;
  }
}

/**
 * 파일 줄 수를 센다. 너무 큰 파일(생성물일 가능성)은 세지 않는다.
 * @param {string} file 파일 경로
 * @returns {number} 줄 수
 */
function countLines(file) {
  try {
    if (fs.statSync(file).size > maxReadBytes) return 0;
    const text = fs.readFileSync(file, 'utf8');
    return text.length === 0 ? 0 : text.split('\n').length;
  } catch {
    return 0;
  }
}

/**
 * 집계와 기준값으로 추가 추천 목록을 만든다.
 * @param {ReturnType<typeof scanProject>} stats 집계 결과
 * @param {typeof defaultThresholds} thresholds 기준값
 * @returns {string[]} 추천 문장 목록
 */
function recommend(stats, thresholds) {
  const items = [];
  if (stats.sourceFiles >= thresholds.serenaFiles || stats.sourceLines >= thresholds.serenaLines) {
    items.push(`Serena: 소스 ${stats.sourceFiles}개 / ${stats.sourceLines}줄 (기준 ${thresholds.serenaFiles}개 또는 ${thresholds.serenaLines}줄). 심볼 참조 추적에 사용`);
  }
  if (stats.sourceFiles >= thresholds.understandFiles) {
    items.push(`Understand Anything: 소스 ${stats.sourceFiles}개 (기준 ${thresholds.understandFiles}개). 전체가 아니라 모듈 단위로, 첫 실행의 토큰 비용을 먼저 알릴 것`);
  }
  if (stats.uiFiles >= thresholds.e2eUiFiles && !stats.hasE2e) {
    items.push(`Playwright: UI 파일 ${stats.uiFiles}개인데 E2E 테스트가 보이지 않음`);
  }
  if (stats.sensitiveHits.size > 0) {
    items.push(`보안 검토: 의존성에서 ${[...stats.sensitiveHits].join(', ')} 발견`);
  }
  if (stats.uiFiles >= thresholds.auditUiFiles) {
    items.push(`Impeccable audit: UI 파일 ${stats.uiFiles}개 (기준 ${thresholds.auditUiFiles}개). 화면 단위로 나눠서 실행`);
  }
  return items;
}

/**
 * 점검 대상인 바로 아래 폴더 이름을 읽는다.
 * @param {string} rootDir 저장소 경로
 * @returns {string[]} 폴더 이름
 */
function listChildDirs(rootDir) {
  return fs.readdirSync(rootDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !skipDirs.has(entry.name) && !backupDirPattern.test(entry.name))
    .map((entry) => entry.name);
}

/**
 * 한 저장소에 따로 놓인 프로젝트 폴더를 찾는다. 루트에 매니페스트나 index.html이 있으면 하나의 프로젝트로 본다.
 * @param {string} rootDir 저장소 경로
 * @returns {string[]} 프로젝트 폴더 이름. 둘보다 적으면 빈 배열
 */
function findSubprojects(rootDir) {
  const hasMarker = (dir, markers) => markers.some((name) => fs.existsSync(path.join(dir, name)));
  if (hasMarker(rootDir, [...manifestNames, 'index.html'])) return [];
  const names = listChildDirs(rootDir)
    .filter((name) => !partDirPattern.test(name))
    .filter((name) => hasMarker(path.join(rootDir, name), [...manifestNames, ...projectMarkers]));
  return names.length >= 2 ? names.sort() : [];
}

/**
 * 프로젝트 하나의 집계와 판정을 출력한다.
 * @param {string} projectDir 프로젝트 경로
 * @param {typeof defaultThresholds} thresholds 기준값
 */
function printReport(projectDir, thresholds) {
  const stats = scanProject(projectDir);
  const items = recommend(stats, thresholds);
  const isNew = stats.sourceFiles === 0 && stats.manifests.length === 0;

  console.log(`- 경로: ${projectDir}`);
  console.log(`- 소스 파일 ${stats.sourceFiles}개, ${stats.sourceLines}줄, UI 파일 ${stats.uiFiles}개, 매니페스트 ${stats.manifests.length}개`);
  if (isNew) {
    console.log('- 판정: 신규 프로젝트. 추가할 도구 없음');
    return;
  }
  if (items.length === 0) {
    console.log('- 판정: 아직 작은 프로젝트. 추가할 도구 없음');
    return;
  }
  console.log('- 추가를 고려할 도구 (설치는 사용자 승인 후):');
  for (const item of items) console.log(`  - ${item}`);
}

/**
 * 진입점: 점검 결과를 출력한다. 아무것도 쓰거나 설치하지 않는다.
 */
function main() {
  const rootDir = path.resolve(process.argv[2] ?? '.');
  if (!fs.existsSync(rootDir) || !fs.statSync(rootDir).isDirectory()) {
    console.error(`폴더가 아닙니다: ${rootDir}`);
    process.exit(1);
  }
  try {
    fs.accessSync(rootDir, fs.constants.R_OK | fs.constants.X_OK);
  } catch {
    console.error(`폴더를 읽을 권한이 없습니다: ${rootDir}`);
    process.exit(1);
  }
  const skillDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const prefFile = findPreferencesFile(rootDir, skillDir);
  const thresholds = loadThresholds(prefFile);
  const subprojects = findSubprojects(rootDir);

  console.log('[dev-recipe-manager] 프로젝트 규모 점검 (읽기 전용)');
  const prefRelative = prefFile ? path.relative(rootDir, prefFile) : '';
  const isOutside = prefRelative === '..' || prefRelative.startsWith(`..${path.sep}`) || path.isAbsolute(prefRelative);
  const prefLabel = prefFile && !isOutside ? prefRelative : prefFile;
  console.log(`- 기준값: ${prefLabel ?? '기본값 (설정 파일 없음)'}`);
  if (subprojects.length > 0) console.log(`- 프로젝트로 보이는 폴더 ${subprojects.length}개를 따로 점검: ${subprojects.join(', ')}`);
  const projectDirs = subprojects.length > 0 ? subprojects.map((name) => path.join(rootDir, name)) : [rootDir];
  for (const projectDir of projectDirs) printReport(projectDir, thresholds);
  if (subprojects.length === 0) return;
  const uncovered = listChildDirs(rootDir)
    .filter((name) => !subprojects.includes(name) && scanProject(path.join(rootDir, name)).sourceFiles > 0);
  const rootFiles = fs.readdirSync(rootDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && sourceExts.has(path.extname(entry.name).toLowerCase()) && !minifiedPattern.test(entry.name))
    .map((entry) => entry.name);
  uncovered.push(...rootFiles);
  if (uncovered.length > 0) console.log(`- 점검에서 빠진 소스 폴더·파일: ${uncovered.join(', ')}`);
}

main();
