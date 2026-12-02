/**
 * Dev-only page (verify.html). Runs every challenge's checks against its
 * solution, which must pass, and its starter, which must not.
 * scripts/verify-dojo.mjs drives it with Playwright.
 */
import { CHALLENGES } from './data/index.ts'
import type { Files } from './data/types.ts'
import { loadAssets } from './runner/assets.ts'
import { buildDoc, loadInto, makeCtx, runCheck } from './runner/run.ts'

const frame = document.getElementById('frame') as HTMLIFrameElement
const out = document.getElementById('out')!

async function evaluate(files: Files, id: string) {
  const ch = CHALLENGES.find((c) => c.id === id)!
  await loadInto(frame, buildDoc(files, await loadAssets()))
  await new Promise((r) => setTimeout(r, 400))
  const ctx = makeCtx(frame, files)
  const results = []
  for (const check of ch.checks) results.push({ label: check.label, ...(await runCheck(check, ctx)) })
  return { results, errors: [...ctx.probe().errors] }
}

async function main() {
  const only = new URLSearchParams(location.search).get('only')
  const report = []
  for (const ch of CHALLENGES) {
    if (only && ch.id !== only) continue
    const solution = await evaluate(ch.solution, ch.id)
    const starter = await evaluate(ch.starter, ch.id)
    report.push({ id: ch.id, solution, starter })
    out.textContent += `${ch.id}\n`
  }
  ;(window as unknown as { __report: unknown }).__report = report
}

main()
