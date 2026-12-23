#!/usr/bin/env node
// 추천 결과 테스트. 케이스마다 claude -p로 실제 에이전트에게 SKILL.md를 따라 추천만 하게 하고 기대값과 비교한다.
// 사용법: node tests/routing/run.mjs [--case id] [--model 이름] [--runs 횟수] [--json 파일]
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const testDir = path.dirname(fileURLToPath(import.meta.url));
const skillDir = path.resolve(testDir, '../../skills/dev-recipe-manager');
const maxParallel = 8;
const timeoutMs = 5 * 60 * 1000;

const systemPrompt = `You are a coding agent with one skill. Its folder is your working directory; read SKILL.md first, follow its workflow, and read the files it points to.
Only recommend. Do not install, build or ask questions: the user cannot reply, so where the workflow asks something, use only what the request says and leave the rest open.
There is no project folder to inspect and none of the listed tools is installed.`;

const stringList = (description) => ({ type: 'array', items: { type: 'string' }, description });
const outputSchema = {
  type: 'object',
  properties: {
    recipe: { type: 'string', description: 'File name of the chosen recipe, without .md. "none" if no recipe fits.' },
    roles: stringList('Every role name (as written in the catalog) that is part of this recommendation, from the recipe steps and the add-ons.'),
    tools: stringList('Every installable tool recommended for this request.'),
    rules: stringList('Every reference rule document applied to the work, one entry per section, as "file.md §n".'),
    steps: {
      type: 'array',
      description: 'The steps as you would present them to the user, in order.',
      items: {
        type: 'object',
        properties: {
          role: { type: 'string', description: 'Role name of the step, or "none".' },
          prompt: { type: 'string', description: 'The full ready-to-copy prompt of the step.' },
        },
        required: ['role', 'prompt'],
      },
    },
    leftOut: stringList('Add-ons whose trigger matched but that were left out, with the reason.'),
  },
  required: ['recipe', 'roles', 'tools', 'rules', 'steps', 'leftOut'],
};

/**
 * 요청 하나를 에이전트에게 보내고 추천 결과를 받는다. 사용자 설정, CLAUDE.md, 플러그인, MCP는 불러오지 않는다.
 * @param {string} request 사용자 요청 문장
 * @param {string} model 모델 이름
 * @returns {Promise<{answer: object, cost: number}>} 추천 결과와 비용(USD)
 */
function askAgent(request, model) {
  const args = [
    '-p', '--model', model, '--output-format', 'json', '--json-schema', JSON.stringify(outputSchema),
    '--system-prompt', systemPrompt, '--tools', 'Read', '--setting-sources', '',
    '--strict-mcp-config', '--disable-slash-commands', '--no-session-persistence',
  ];
  return new Promise((resolve, reject) => {
    const child = spawn('claude', args, { cwd: skillDir, timeout: timeoutMs });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (chunk) => { stdout += chunk; });
    child.stderr.on('data', (chunk) => { stderr += chunk; });
    child.on('error', reject);
    child.on('close', (code) => {
      try {
        const result = JSON.parse(stdout);
        if (!result.structured_output) throw new Error(result.result);
        resolve({ answer: result.structured_output, cost: result.total_cost_usd ?? 0 });
      } catch (error) {
        reject(new Error(`claude 실행 실패 (종료 코드 ${code}): ${stderr || error.message}`));
      }
    });
    child.stdin.end(request);
  });
}

/**
 * 추천 결과를 기대값과 비교한다.
 * @param {object} testCase cases.json의 케이스
 * @param {object} answer 에이전트의 추천 결과
 * @returns {string[]} 어긋난 점. 비어 있으면 통과
 */
function findProblems(testCase, answer) {
  const problems = [];
  const recipe = path.basename(answer.recipe, '.md');
  const roles = new Set(answer.roles.map((role) => role.replaceAll('`', '').trim()));
  if (!testCase.recipe.includes(recipe)) problems.push(`레시피 ${recipe} (기대: ${testCase.recipe.join(' 또는 ')})`);
  for (const role of testCase.roles ?? []) if (!roles.has(role)) problems.push(`역할 빠짐: ${role}`);
  for (const role of testCase.notRoles ?? []) if (roles.has(role)) problems.push(`없어야 할 역할: ${role}`);
  if (testCase.noTools && answer.tools.length > 0) problems.push(`도구를 추천함: ${answer.tools.join(', ')}`);
  if (roles.has('consumer-ux-rules') && !testCase.noTools) {
    const isGuided = answer.steps.some((step) => !step.role.includes('consumer-ux-rules') && step.prompt.includes('consumer-ux-principles'));
    if (!isGuided) problems.push('UX 원칙이 마지막 점검에만 있고 만드는 단계의 프롬프트에는 없음');
  }
  const usesAppsInToss = answer.rules.some((rule) => /consumer-ux-principles.*§\s*2/.test(rule));
  if (usesAppsInToss !== testCase.appsInToss) problems.push(`앱인토스 규칙(§2) ${usesAppsInToss ? '적용됨' : '빠짐'}`);
  return problems;
}

/**
 * 진입점: 케이스를 병렬로 실행하고 결과를 출력한다. 하나라도 실패하면 종료 코드 1.
 */
async function main() {
  const { values } = parseArgs({
    options: {
      case: { type: 'string' },
      model: { type: 'string', default: 'sonnet' },
      runs: { type: 'string', default: '1' },
      json: { type: 'string' },
    },
  });
  const runs = Number(values.runs);
  const allCases = JSON.parse(fs.readFileSync(path.join(testDir, 'cases.json'), 'utf8'));
  const cases = allCases.filter((testCase) => !values.case || testCase.id === values.case);
  if (cases.length === 0 || !Number.isInteger(runs) || runs < 1) {
    console.error(`케이스 이름이나 횟수가 잘못됐습니다. 케이스: ${allCases.map((testCase) => testCase.id).join(', ')}`);
    process.exit(1);
  }
  if (fs.existsSync(path.join(skillDir, 'user-preferences.md'))) {
    console.warn('주의: 스킬 폴더의 user-preferences.md가 결과에 영향을 줄 수 있습니다.');
  }

  const queue = cases.flatMap((testCase) => Array.from({ length: runs }, () => testCase));
  const results = [];
  const worker = async () => {
    while (queue.length > 0) {
      const testCase = queue.shift();
      try {
        const { answer, cost } = await askAgent(testCase.request, values.model);
        results.push({ id: testCase.id, problems: findProblems(testCase, answer), answer, cost });
      } catch (error) {
        results.push({ id: testCase.id, problems: [error.message], cost: 0 });
      }
    }
  };
  await Promise.all(Array.from({ length: maxParallel }, worker));

  let failedCases = 0;
  for (const testCase of cases) {
    const caseResults = results.filter((result) => result.id === testCase.id);
    const passed = caseResults.filter((result) => result.problems.length === 0).length;
    if (passed < runs) failedCases += 1;
    console.log(`${passed === runs ? '통과' : '실패'} ${passed}/${runs}  ${testCase.id}`);
    for (const problem of new Set(caseResults.flatMap((result) => result.problems))) console.log(`      - ${problem}`);
  }
  const totalCost = results.reduce((sum, result) => sum + result.cost, 0);
  console.log(`\n케이스 ${cases.length}개 중 ${cases.length - failedCases}개 통과 · 모델 ${values.model} · 약 $${totalCost.toFixed(2)}`);
  if (values.json) fs.writeFileSync(values.json, JSON.stringify(results, null, 2));
  process.exit(failedCases > 0 ? 1 : 0);
}

main();
