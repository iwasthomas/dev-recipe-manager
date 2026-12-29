#!/usr/bin/env node
// 정적 검사. 에이전트를 부르지 않으므로 비용이 들지 않고 CI에서 돌린다.
// 버전 일치, 레시피 목록과 테스트 케이스, 레시피 형식, 상대 경로, project-check.mjs 실행, sources.md 확인 날짜를 본다.
// 사용법: node tests/static/check.mjs
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const repoDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const skillDir = path.join(repoDir, 'skills/dev-recipe-manager');
const recipeDir = path.join(skillDir, 'recipes');
// 사용자가 만들 때만 있는 파일. 없어도 오류가 아니다.
const optionalPaths = new Set(['user-preferences.md']);
// 스킬 폴더 기준으로 적는 경로의 첫 폴더
const skillRootDirs = ['references', 'catalog', 'templates', 'scripts', 'recipes', 'agents', 'adapters'];
// 같은 이름이지만 다른 도구에 속한 파일 (sources.md가 설명하는 외부 스킬의 파일)
const foreignPaths = new Set(['scripts/gate.mjs']);
const recipeSections = ['## 스킬 모음', '## Steps', '## Approval gates', '## Avoid'];
const staleDays = 90;

const errors = [];
const warnings = [];

const read = (file) => fs.readFileSync(path.join(repoDir, file), 'utf8');

/**
 * 플러그인 정의, SKILL.md, README 배지의 버전이 모두 같은지 본다.
 */
function checkVersions() {
  const versions = {
    '.claude-plugin/marketplace.json': JSON.parse(read('.claude-plugin/marketplace.json')).plugins[0].version,
    '.claude-plugin/plugin.json': JSON.parse(read('.claude-plugin/plugin.json')).version,
    'SKILL.md metadata.version': read('skills/dev-recipe-manager/SKILL.md').match(/^\s*version:\s*"?([\d.]+)"?/m)?.[1],
    'README.md 배지': read('README.md').match(/badge\/version-([\d.]+)-/)?.[1],
    'README.ko.md 배지': read('README.ko.md').match(/badge\/version-([\d.]+)-/)?.[1],
  };
  const distinct = new Set(Object.values(versions));
  if (distinct.size !== 1) {
    errors.push(`버전 불일치: ${Object.entries(versions).map(([where, version]) => `${where}=${version}`).join(', ')}`);
  }
  const changelog = read('CHANGELOG.md');
  const [version] = distinct;
  if (distinct.size === 1 && !changelog.includes(`## ${version} `)) errors.push(`CHANGELOG.md에 ${version} 항목이 없음`);
}

/**
 * 코드 펜스 안의 줄을 뺀 줄 목록을 돌려준다.
 * @param {string} text Markdown 본문
 * @returns {string[]} 펜스 밖의 줄
 */
function withoutCodeFences(text) {
  let inFence = false;
  return text.split(/\r?\n/).filter((line) => {
    if (line.trimStart().startsWith('```')) {
      inFence = !inFence;
      return false;
    }
    return !inFence;
  });
}

/**
 * 레시피 파일, recipe-index.md, 추천 테스트 케이스가 서로 맞는지 본다.
 */
function checkRecipes() {
  const recipes = fs.readdirSync(recipeDir).filter((name) => name.endsWith('.md') && !name.startsWith('_')).map((name) => name.slice(0, -3));
  const index = fs.readFileSync(path.join(skillDir, 'references/recipe-index.md'), 'utf8');
  const cases = JSON.parse(read('tests/routing/cases.json'));
  const expected = new Set(cases.flatMap((testCase) => (Array.isArray(testCase.recipe) ? testCase.recipe : [])));
  const ids = new Set();

  for (const recipe of recipes) {
    if (!index.includes(`\`${recipe}.md\``)) errors.push(`recipe-index.md에 ${recipe}.md가 없음`);
    if (!expected.has(recipe)) errors.push(`추천 테스트에 ${recipe} 레시피를 기대하는 케이스가 없음 (tests/routing/cases.json)`);
    const lines = withoutCodeFences(fs.readFileSync(path.join(recipeDir, `${recipe}.md`), 'utf8'));
    for (const section of recipeSections) {
      if (!lines.includes(section)) errors.push(`recipes/${recipe}.md에 "${section}" 절이 없음 (_FORMAT.md)`);
    }
  }
  for (const testCase of cases) {
    if (ids.has(testCase.id)) errors.push(`추천 테스트 케이스 id 중복: ${testCase.id}`);
    ids.add(testCase.id);
    if (!Array.isArray(testCase.recipe)) {
      errors.push(`케이스 ${testCase.id}의 recipe가 배열이 아님`);
      continue;
    }
    for (const recipe of testCase.recipe) {
      if (recipe !== 'none' && !recipes.includes(recipe)) errors.push(`케이스 ${testCase.id}가 없는 레시피 ${recipe}를 기대함`);
    }
  }
}

/**
 * 스킬 폴더의 Markdown 파일에 백틱으로 적은 경로가 실제로 있는지 본다.
 * ./ 또는 ../로 시작하면 그 파일 기준, references/ 같은 스킬 폴더 이름으로 시작하면 스킬 폴더 기준으로 찾는다.
 */
function checkRelativePaths() {
  const stack = [skillDir];
  while (stack.length > 0) {
    const dir = stack.pop();
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        stack.push(full);
        continue;
      }
      if (!entry.name.endsWith('.md')) continue;
      const text = fs.readFileSync(full, 'utf8');
      const rootPattern = new RegExp(`\`((?:\\.{1,2}/|(?:${skillRootDirs.join('|')})/)[^\`\\s]+)\``, 'g');
      for (const match of text.matchAll(rootPattern)) {
        const target = match[1].replace(/[#§].*$/, '');
        if (optionalPaths.has(path.basename(target)) || foreignPaths.has(target) || target.includes('<')) continue;
        const base = target.startsWith('.') ? dir : skillDir;
        if (!fs.existsSync(path.resolve(base, target))) {
          errors.push(`${path.relative(repoDir, full)}: 없는 경로 ${match[1]}`);
        }
      }
    }
  }
}

/**
 * project-check.mjs가 이 저장소에서 오류 없이 끝나는지 본다.
 */
function checkProjectScript() {
  const result = spawnSync(process.execPath, [path.join(skillDir, 'scripts/project-check.mjs'), repoDir], { encoding: 'utf8' });
  if (result.status !== 0) errors.push(`project-check.mjs 실패 (종료 코드 ${result.status}): ${result.stderr.trim()}`);
}

/**
 * sources.md 표에서 확인 날짜가 오래된 줄을 경고한다. 날짜가 지나도 CI가 깨지지 않도록 오류로 보지 않는다.
 */
function checkSourceDates() {
  const now = Date.now();
  for (const line of read('skills/dev-recipe-manager/catalog/sources.md').split(/\r?\n/)) {
    if (!line.startsWith('|')) continue;
    const dates = [...line.matchAll(/\b(20\d\d-\d\d-\d\d)\b/g)].map((match) => match[1]);
    if (dates.length === 0) continue;
    const newest = dates.sort().at(-1);
    const ageDays = Math.floor((now - Date.parse(newest)) / 86400000);
    if (Number.isNaN(ageDays)) {
      warnings.push(`sources.md: ${line.split('|')[1].trim()} 날짜 ${newest}를 읽을 수 없음`);
      continue;
    }
    if (ageDays > staleDays) warnings.push(`sources.md: ${line.split('|')[1].trim()} 확인 날짜 ${newest} (${ageDays}일 전). 설치 전에 다시 확인 필요`);
  }
}

/**
 * hooks.json이 읽히는지, 가리키는 스크립트가 있는지 본다.
 */
function checkHooks() {
  const text = read('skills/hooks/hooks.json');
  JSON.parse(text);
  for (const [, target] of text.matchAll(/\$\{CLAUDE_PLUGIN_ROOT\}\/([^"]+)/g)) {
    if (!fs.existsSync(path.join(repoDir, 'skills', target))) errors.push(`hooks.json: 없는 파일 ${target}`);
  }
}

checkVersions();
checkRecipes();
checkRelativePaths();
checkProjectScript();
checkSourceDates();
checkHooks();

for (const warning of warnings) console.log(`경고 ${warning}`);
for (const error of errors) console.log(`오류 ${error}`);
console.log(errors.length === 0 ? `정적 검사 통과 (경고 ${warnings.length}개)` : `정적 검사 실패: 오류 ${errors.length}개`);
process.exit(errors.length === 0 ? 0 : 1);
