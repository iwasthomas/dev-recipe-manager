#!/usr/bin/env node
// dev-recipe-manager 게이트. 세션에서 프로젝트 파일을 처음 고치기 전에, 사용자가 확인 창에서 승인해야 열린다.
// 훅: gate.mjs session-start | pre-edit | pre-shell | post-shell (stdin으로 훅 입력 JSON)
// 에이전트: gate.mjs open "<무엇을 왜 만드는지 한 줄>"  → pre-shell 훅이 사용자에게 확인을 받고, 실행되면 post-shell 훅이 연다.
// 끄기: 환경 변수 DEV_RECIPE_MANAGER_GATE=off 또는 프로젝트의 .dev-recipe-manager/gate-off 파일.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const self = fileURLToPath(import.meta.url);
const openPattern = /gate\.mjs["']?\s+open\b/;
const openCommand = `node "${self}" open "<무엇을 만들거나 고치는지 한 줄>"`;
const stateDir = path.join(os.tmpdir(), 'dev-recipe-manager-gate');

const mode = process.argv[2];

if (mode === 'open') {
  console.log('dev-recipe-manager 게이트 열기 요청을 실행했습니다.');
  process.exit(0);
}

const input = JSON.parse(fs.readFileSync(0, 'utf8') || '{}');
const projectDir = path.resolve(process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd());
const marker = path.join(stateDir, String(input.session_id || 'unknown').replace(/[^\w-]/g, '_'));

const disabled =
  process.env.DEV_RECIPE_MANAGER_GATE === 'off' || fs.existsSync(path.join(projectDir, '.dev-recipe-manager', 'gate-off'));
if (disabled) process.exit(0);

const respond = (hookEventName, fields) => {
  console.log(JSON.stringify({ hookSpecificOutput: { hookEventName, ...fields } }));
};

/** 프로젝트 폴더 안의 파일인지 본다. 임시 파일, 메모리, 다른 폴더는 막지 않는다. */
const insideProject = (file) => {
  const relative = path.relative(projectDir, path.resolve(projectDir, file));
  return relative !== '' && relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
};

const command = String(input.tool_input?.command ?? '');

if (mode === 'session-start') {
  respond('SessionStart', {
    additionalContext: [
      'dev-recipe-manager가 설치돼 있습니다. 개발·디자인 작업(새 기능, 모양이나 동작 바꾸기)은 파일을 만들거나 고치기 전에 반드시 dev-recipe-manager 스킬을 먼저 따릅니다.',
      '순서: 이해가 맞을 때까지 질문 → 레시피와 스킬 정하기 → 필요한 스킬이 있는지 확인 → 이해한 내용·쓸 스킬·설치할 것을 보여 주고 승인 → 설치하고 읽히는지 확인 → 만들기.',
      '질문 없이 바로 해도 되는 것은 오타와 위치가 분명한 버그뿐입니다.',
      `이 세션에서 프로젝트 파일을 처음 고치기 전에 다음 명령을 실행합니다. 사용자에게 확인 창이 뜹니다: ${openCommand}`,
    ].join('\n'),
  });
} else if (mode === 'pre-edit') {
  const file = input.tool_input?.file_path ?? input.tool_input?.notebook_path;
  if (file && insideProject(file) && !fs.existsSync(marker)) {
    respond('PreToolUse', {
      permissionDecision: 'deny',
      permissionDecisionReason:
        'dev-recipe-manager 게이트가 닫혀 있습니다. dev-recipe-manager 스킬을 따라 질문하고, 이해한 내용과 쓸 스킬을 사용자에게 승인받으세요. ' +
        `승인받았거나 오타·위치가 분명한 버그라면 먼저 실행하세요: ${openCommand}`,
    });
  }
} else if (mode === 'pre-shell' && openPattern.test(command)) {
  respond('PreToolUse', {
    permissionDecision: 'ask',
    permissionDecisionReason: `dev-recipe-manager: 이 세션에서 파일 수정을 시작할까요? ${command.split(openPattern)[1]?.trim() ?? ''}`,
  });
} else if (mode === 'post-shell' && openPattern.test(command)) {
  fs.mkdirSync(stateDir, { recursive: true });
  fs.writeFileSync(marker, `${new Date().toISOString()}\n`);
}
