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
  const flag = (dir, name) => {
    fs.mkdirSync(path.join(dir, '.dev-recipe-manager'), { recursive: true });
    fs.writeFileSync(path.join(dir, '.dev-recipe-manager', name), '');
  };
  flag(project, 'gate-on');
  const env = { ...process.env, HOME: root, USERPROFILE: root, TMPDIR: root, TEMP: root, TMP: root, CLAUDE_PROJECT_DIR: project };
  delete env.DEV_RECIPE_MANAGER_GATE;
  delete env.PLUGIN_ROOT;
  const run = (mode, toolInput, { session = 's1', extraEnv = {}, prompt, cwd = project } = {}) => {
    const result = spawnSync(process.execPath, [gate, mode], {
      input: JSON.stringify({ session_id: session, cwd, tool_input: toolInput, prompt }),
      env: { ...env, CLAUDE_PROJECT_DIR: cwd, ...extraEnv },
      encoding: 'utf8',
    });
    assert.equal(result.status, 0, result.stderr);
    return result.stdout.trim() ? JSON.parse(result.stdout).hookSpecificOutput : null;
  };
  return { root, project, run, flag };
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

test('pass는 확인 창 없이 열고, 다른 명령이 붙으면 허용하지 않는다', () => {
  const { project, run } = setup();
  const file = { file_path: path.join(project, 'app.js') };
  const pass = `node "${gate}" pass "목차 간격을 더 넓혀"`;
  for (const command of [`${pass} && rm -rf .`, `${pass}; echo`, `${pass} > a.js`, `node "${gate}" pass "$(rm -rf .)"`, `node "${gate}" pass "a” ; rm x; “"`, `echo && ${pass}`]) {
    assert.notEqual(run('pre-shell', { command })?.permissionDecision, 'allow', command);
    assert.equal(run('pre-edit', file).permissionDecision, 'deny', command);
  }
  assert.equal(run('pre-shell', { command: pass }).permissionDecision, 'allow');
  assert.equal(run('pre-edit', file), null);
  assert.equal(run('pre-shell', { command: pass }, { session: 's2', extraEnv: { PLUGIN_ROOT: '/plugin' } }), null);
  assert.equal(run('pre-edit', file, { session: 's2' }), null);
});

test('다른 명령에는 관여하지 않는다', () => {
  const { run } = setup();
  assert.equal(run('pre-shell', { command: 'npm test' }), null);
});

test('환경 변수나 gate-off 파일로 끈다', () => {
  const { project, run, flag } = setup();
  const file = { file_path: path.join(project, 'app.js') };
  assert.equal(run('pre-edit', file, { extraEnv: { DEV_RECIPE_MANAGER_GATE: 'off' } }), null);
  flag(project, 'gate-off');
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

test('gate-on이 없는 폴더에서는 아무것도 하지 않는다', () => {
  const { root, run, flag } = setup();
  const other = path.join(root, 'other');
  fs.mkdirSync(other);
  flag(root, 'gate-on'); // 홈 폴더의 표시는 보지 않는다
  const at = { cwd: other };
  assert.equal(run('session-start', undefined, at), null);
  assert.equal(run('pre-edit', { file_path: path.join(other, 'a.js') }, at), null);
  for (const command of ['echo hi > a.js', 'npm install react', 'touch .dev-recipe-manager/gate-on']) {
    assert.equal(run('pre-shell', { command }, at), null, command);
  }
});

test('하위 폴더에서 열거나 상위 폴더에서 열어도 그 프로젝트의 표시를 따른다', () => {
  const { root, project, run, flag } = setup();
  const sub = path.join(project, 'src');
  fs.mkdirSync(sub);
  assert.equal(run('pre-edit', { file_path: path.join(sub, 'a.js') }, { cwd: sub }).permissionDecision, 'deny');
  const parent = path.join(root, 'repos');
  const child = path.join(parent, 'mine');
  fs.mkdirSync(path.join(parent, 'work'), { recursive: true });
  flag(child, 'gate-on');
  const at = { cwd: parent };
  assert.equal(run('pre-edit', { file_path: path.join(child, 'a.js') }, at).permissionDecision, 'deny');
  assert.equal(run('pre-shell', { command: 'echo hi > mine/a.js' }, at).permissionDecision, 'deny');
  assert.equal(run('pre-edit', { file_path: path.join(parent, 'work', 'a.js') }, at), null);
  assert.equal(run('pre-shell', { command: openCommand }, at).permissionDecision, 'ask');
});

test('켜진 프로젝트에서 켜고 끄는 파일을 바꾸면 열려 있어도 사용자에게 묻는다', () => {
  const { project, run } = setup();
  run('post-shell', { command: openCommand });
  const file = { file_path: path.join(project, '.dev-recipe-manager', 'gate-off') };
  assert.equal(run('pre-edit', file).permissionDecision, 'ask');
  assert.equal(run('pre-shell', { command: 'rm .dev-recipe-manager/gate-on' }).permissionDecision, 'ask');
  assert.equal(run('pre-edit', file, { extraEnv: { PLUGIN_ROOT: '/plugin' } }).permissionDecision, 'deny');
  assert.equal(run('pre-shell', { command: 'ls .dev-recipe-manager/gate-on 2>/dev/null' }), null);
});
