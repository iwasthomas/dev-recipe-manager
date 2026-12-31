#!/usr/bin/env node
// dev-recipe-manager 게이트. 세션에서 프로젝트 파일을 처음 고치기 전에, 사용자가 승인해야 열린다.
// Claude Code는 확인 창으로, Codex는 확인 창을 띄우는 훅 응답이 없어 사용자가 "승인"이라고 답해야 열린다.
// 훅: gate.mjs session-start | user-prompt | pre-edit | pre-shell | post-shell (stdin으로 훅 입력 JSON)
// 에이전트: gate.mjs open "<무엇을 왜 만드는지 한 줄>"  → pre-shell 훅이 사용자에게 확인을 받고, 실행되면 post-shell 훅이 연다.
// 기본은 꺼짐. 프로젝트의 .dev-recipe-manager/gate-on 파일이 있는 폴더(와 그 아래)에서만 안내하고 막는다.
// 가장 가까운 표시가 이긴다(같은 폴더면 gate-off가 이긴다). 환경 변수 DEV_RECIPE_MANAGER_GATE=off는 전부 끈다.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const self = fileURLToPath(import.meta.url);
const openPattern = /gate\.mjs["']?\s+open\b/;
const openCommand = `node "${self}" open "<무엇을 만들거나 고치는지 한 줄>"`;
const stateDir = path.join(os.tmpdir(), 'dev-recipe-manager-gate');

// 훅은 `node -e "import(...)" <mode>`로 불러서 mode의 위치가 직접 실행할 때와 다르다. 셸마다 다른 변수 문법을 쓰지 않기 위해서다.
const modes = ['open', 'session-start', 'user-prompt', 'pre-edit', 'pre-shell', 'post-shell'];
const mode = process.argv.slice(1, 3).find((argument) => modes.includes(argument));
// Codex만 플러그인 훅에 PLUGIN_ROOT를 준다.
const codex = Boolean(process.env.PLUGIN_ROOT);
const approvalPattern = /^\s*(승인(합니다|해|이야)?|approved?)\s*[.!]*\s*$/i;

if (mode === 'open') {
  console.log('dev-recipe-manager 게이트 열기 요청을 실행했습니다.');
  process.exit(0);
}

const input = JSON.parse(fs.readFileSync(0, 'utf8') || '{}');
const projectDir = path.resolve(process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd());
const marker = path.join(stateDir, String(input.session_id || 'unknown').replace(/[^\w-]/g, '_'));

if (process.env.DEV_RECIPE_MANAGER_GATE === 'off') process.exit(0);

/** 폴더에서 위로 올라가며 켜는 표시를 찾는다. 홈 폴더와 그 위의 표시는 보지 않는다(전부 켜지는 것을 막는다). */
const enabled = (startDir) => {
  for (let dir = path.resolve(startDir); dir !== os.homedir() && dir !== path.dirname(dir); dir = path.dirname(dir)) {
    const has = (name) => fs.existsSync(path.join(dir, '.dev-recipe-manager', name));
    if (has('gate-off')) return false;
    if (has('gate-on')) return true;
  }
  return false;
};
/** 프로젝트 폴더 기준의 파일이 켜진 곳에 있는지 본다. 상위 폴더에서 열어도 하위 프로젝트의 표시를 따른다. */
const enabledFor = (file) => enabled(path.dirname(path.resolve(projectDir, file)));

const respond = (hookEventName, fields) => {
  console.log(JSON.stringify({ hookSpecificOutput: { hookEventName, ...fields } }));
};

/** 프로젝트 폴더 안의 파일인지 본다. 임시 파일, 메모리, 다른 폴더는 막지 않는다. */
const insideProject = (file) => {
  const relative = path.relative(projectDir, path.resolve(projectDir, file));
  return relative !== '' && relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
};

const command = String(input.tool_input?.command ?? '');

const howToOpen = codex
  ? '사용자에게 이해한 내용과 쓸 스킬을 보여 주고 "승인" 한 단어로 답해 달라고 하세요. 그 답이 오면 열립니다.'
  : `승인받았거나 오타·위치가 분명한 버그라면 먼저 실행하세요(사용자에게 확인 창이 뜹니다): ${openCommand}`;
const switchReason = 'dev-recipe-manager를 켜고 끄는 파일(gate-on, gate-off)을 바꾸려 합니다. 사용자가 부탁한 것이 맞나요?';
/** 켜진 프로젝트에서 에이전트가 스스로 끄지 못하게 한다. Codex는 확인 창이 없어 거절한다. */
const askSwitch = () => respond('PreToolUse', {
  permissionDecision: codex ? 'deny' : 'ask',
  permissionDecisionReason: codex ? `${switchReason} Codex에서는 사용자가 직접 바꿔 달라고 하세요.` : switchReason,
});
const closedReason = `dev-recipe-manager 게이트가 닫혀 있습니다. dev-recipe-manager 스킬을 따라 질문하세요. ${howToOpen}`;

const open = () => {
  fs.mkdirSync(stateDir, { recursive: true });
  fs.writeFileSync(marker, `${new Date().toISOString()}\n`);
};

/** 고치려는 파일 목록. Codex의 apply_patch는 패치 본문에 파일 이름이 있다. */
const editedFiles = () => {
  const file = input.tool_input?.file_path ?? input.tool_input?.notebook_path;
  if (file) return [file];
  return [...command.matchAll(/^\*\*\* (?:(?:Add|Update|Delete) File|Move to): (.+?)\s*$/gm)].map((match) => match[1]);
};

/**
 * 셸 명령이 프로젝트에 파일을 쓰는 흔한 모양인지 본다. 막을 수 있는 것만 막는 것이라,
 * 스크립트나 프로그램이 안에서 쓰는 파일은 알 수 없다.
 */
const writesProject = (line) => {
  const quoted = [];
  const bare = line.replace(/"(?:\\.|[^"\\])*"|'[^']*'/g, (text) => `\u0000${quoted.push(text.slice(1, -1)) - 1}\u0000`);
  const restore = (word) => word.replace(/\u0000(\d+)\u0000/g, (_, index) => quoted[Number(index)]);
  const isTarget = (word) => {
    const target = restore(word);
    return !/^(&|\/dev\/|\$|%|NUL$)/i.test(target) && insideProject(target) && enabledFor(target);
  };
  for (const [, target] of bare.matchAll(/(?<![-=<>])>>?(?!&)\s*([^\s;&|<>()]+)/g)) {
    if (isTarget(target)) return true;
  }
  // 대상 파일을 알 수 없는 명령은 명령을 실행하는 폴더의 표시를 따른다.
  const here = enabled(input.cwd || projectDir);
  if (here && /(^|[;&|(]\s*)(tee|sed\s+(-\S+\s+)*(-i|--in-place)|perl\s+-\w*i|git\s+apply|patch|Set-Content|Add-Content|Out-File|New-Item)\b/im.test(bare)) return true;
  if (here && /(^|[;&|(]\s*)(npm|pnpm|yarn|bun)\s+(create|init|install|add|i)\b/m.test(bare)) return true;
  for (const [, verb, rest] of bare.matchAll(/(?:^|[;&|(]\s*)(cp|mv|touch)\s+([^;&|<>)\n]+)/gm)) {
    const paths = rest.trim().split(/\s+/).filter((word) => !word.startsWith('-'));
    if ((verb === 'touch' ? paths : paths.slice(-1)).some(isTarget)) return true;
  }
  return false;
};

if (mode === 'session-start') {
  if (!enabled(projectDir)) process.exit(0);
  respond('SessionStart', {
    additionalContext: [
      'dev-recipe-manager가 설치돼 있습니다. 개발·디자인 작업(새 기능, 모양이나 동작 바꾸기)은 파일을 만들거나 고치기 전에 반드시 dev-recipe-manager 스킬을 먼저 따릅니다.',
      '순서: 이해가 맞을 때까지 질문 → 레시피와 스킬 정하기 → 필요한 스킬이 있는지 확인 → 이해한 내용·쓸 스킬·설치할 것을 보여 주고 승인 → 설치하고 읽히는지 확인 → 만들기.',
      '질문 없이 바로 해도 되는 것은 오타와 위치가 분명한 버그뿐입니다.',
      codex
        ? '파일 수정이나 쓰기 권한이 없어도 질문은 할 수 있습니다. 질문을 모두 하고 답을 기다립니다.'
        : '',
      `이 세션에서 프로젝트 파일을 처음 고치기 전에 열어야 합니다. ${howToOpen}`,
    ].filter(Boolean).join('\n'),
  });
} else if (mode === 'user-prompt') {
  if (codex && approvalPattern.test(String(input.prompt ?? ''))) open();
} else if (mode === 'pre-edit') {
  const files = editedFiles().filter(insideProject).filter(enabledFor);
  if (files.some((file) => /(^|[\\/])gate-(on|off)$/.test(file))) {
    askSwitch();
  } else if (!fs.existsSync(marker) && files.length > 0) {
    respond('PreToolUse', { permissionDecision: 'deny', permissionDecisionReason: closedReason });
  }
} else if (mode === 'pre-shell') {
  if (openPattern.test(command)) {
    // Codex는 ask를 지원하지 않는다. 에이전트가 스스로 열지 못하게 거절한다.
    respond('PreToolUse', codex
      ? { permissionDecision: 'deny', permissionDecisionReason: closedReason }
      : { permissionDecision: 'ask', permissionDecisionReason: `dev-recipe-manager: 이 세션에서 파일 수정을 시작할까요? ${command.split(openPattern)[1]?.trim() ?? ''}` });
  } else if (/gate-(on|off)\b/.test(command) && /(^|[;&|(]\s*)(git\s+)?(rm|del|mv|cp|touch|ni|New-Item|Remove-Item|Set-Content|Out-File)\b|>\s*["']?\S*gate-(on|off)/im.test(command) && enabled(input.cwd || projectDir)) {
    askSwitch();
  } else if (!fs.existsSync(marker) && writesProject(command)) {
    respond('PreToolUse', { permissionDecision: 'deny', permissionDecisionReason: closedReason });
  }
} else if (mode === 'post-shell' && !codex && openPattern.test(command)) {
  open();
}
