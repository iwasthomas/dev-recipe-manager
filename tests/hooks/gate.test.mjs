// 게이트 훅 테스트. 사용법: node --test tests/hooks/gate.test.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const gate = fileURLToPath(new URL('../../skills/hooks/gate.mjs', import.meta.url));

function setup() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'gate-test-'));
  const project = path.join(root, 'project');
  fs.mkdirSync(project);
  const env = { ...process.env, TMPDIR: root, TEMP: root, TMP: root, CLAUDE_PROJECT_DIR: project };
  delete env.DEV_RECIPE_MANAGER_GATE;
  delete env.PLUGIN_ROOT;
  const run = (mode, toolInput, { session = 's1', extraEnv = {}, prompt } = {}) => {
    const result = spawnSync(process.execPath, [gate, mode], {
      input: JSON.stringify({ session_id: session, cwd: project, tool_input: toolInput, prompt }),
      env: { ...env, ...extraEnv },
      encoding: 'utf8',
    });
    assert.equal(result.status, 0, result.stderr);
    return result.stdout.trim() ? JSON.parse(result.stdout).hookSpecificOutput : null;
  };
  return { project, run };
}

const openCommand = `node "${gate}" open "로그인 화면 추가"`;

test('열기 전에는 프로젝트 파일 수정을 막는다', () => {
  const { project, run } = setup();
  assert.equal(run('pre-edit', { file_path: path.join(project, 'app.js') }).permissionDecision, 'deny');
  assert.equal(run('pre-edit', { notebook_path: 'a.ipynb' }).permissionDecision, 'deny');
});

test('프로젝트 밖 파일은 막지 않는다', () => {
  const { project, run } = setup();
  assert.equal(run('pre-edit', { file_path: path.join(project, '..', 'notes.md') }), null);
});

test('열기 명령은 사용자에게 묻고, 실행된 뒤에 그 세션만 연다', () => {
  const { project, run } = setup();
  const file = { file_path: path.join(project, 'app.js') };
  const asked = run('pre-shell', { command: openCommand });
  assert.equal(asked.permissionDecision, 'ask');
  assert.match(asked.permissionDecisionReason, /로그인 화면 추가/);
  assert.equal(run('pre-edit', file).permissionDecision, 'deny');
  run('post-shell', { command: openCommand });
  assert.equal(run('pre-edit', file), null);
  assert.equal(run('pre-edit', file, { session: 's2' }).permissionDecision, 'deny');
});

test('다른 명령에는 관여하지 않는다', () => {
  const { run } = setup();
  assert.equal(run('pre-shell', { command: 'npm test' }), null);
});

test('환경 변수나 gate-off 파일로 끈다', () => {
  const { project, run } = setup();
  const file = { file_path: path.join(project, 'app.js') };
  assert.equal(run('pre-edit', file, { extraEnv: { DEV_RECIPE_MANAGER_GATE: 'off' } }), null);
  fs.mkdirSync(path.join(project, '.dev-recipe-manager'));
  fs.writeFileSync(path.join(project, '.dev-recipe-manager', 'gate-off'), '');
  assert.equal(run('pre-edit', file), null);
  assert.equal(run('session-start'), null);
});

test('셸로 프로젝트에 쓰는 흔한 명령은 열기 전에 막는다', () => {
  const { run } = setup();
  for (const command of [
    'echo hi > app.js', "cat <<'EOF' >> src/a.ts\nx\nEOF", 'printf x | tee a.txt', "sed -i 's/a/b/' app.js",
    'echo hi > "my file.txt"', 'cp /tmp/a.js app.js', 'touch new.js', 'git apply fix.patch', 'npm install react',
    'Set-Content -Path a.txt -Value hi',
  ]) {
    assert.equal(run('pre-shell', { command })?.permissionDecision, 'deny', command);
  }
});

test('읽기와 프로젝트 밖 쓰기는 막지 않는다', () => {
  const { run } = setup();
  for (const command of [
    'npm test', 'git status 2>&1', 'ls > /dev/null', 'grep "a > b" app.js', "node -e 'const f = (x) => x'",
    'cat app.js > /tmp/copy.js', 'cp app.js /tmp/backup.js', 'git log --oneline',
  ]) {
    assert.equal(run('pre-shell', { command }), null, command);
  }
});

test('Codex: apply_patch를 막고, 사용자가 "승인"이라고 답해야 열린다', () => {
  const { run } = setup();
  const codex = { extraEnv: { PLUGIN_ROOT: '/plugin' } };
  const patch = { command: '*** Begin Patch\n*** Add File: hello.txt\n+hi\n*** End Patch' };
  assert.equal(run('pre-edit', patch, codex).permissionDecision, 'deny');
  assert.equal(run('pre-shell', { command: openCommand }, codex).permissionDecision, 'deny');
  run('post-shell', { command: openCommand }, codex);
  run('user-prompt', undefined, { ...codex, prompt: '승인하지 마' });
  assert.equal(run('pre-edit', patch, codex).permissionDecision, 'deny');
  run('user-prompt', undefined, { ...codex, prompt: '승인' });
  assert.equal(run('pre-edit', patch, codex), null);
});

test('Claude Code에서는 "승인" 답만으로 열지 않는다', () => {
  const { project, run } = setup();
  run('user-prompt', undefined, { prompt: '승인' });
  assert.equal(run('pre-edit', { file_path: path.join(project, 'app.js') }).permissionDecision, 'deny');
});
