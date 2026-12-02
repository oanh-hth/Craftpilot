/**
 * Proves every FX Dojo challenge is winnable and not pre-solved:
 * each solution passes all of its checks, and each starter fails at least one.
 * Usage: npm run dojo:verify [-- <challenge-id>] [--shots]
 */
import { spawn } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { createRequire } from 'node:module'

// Playwright is not a project dependency: install it yourself (npm i -D playwright) or use a global one.
const { chromium } = createRequire(import.meta.url)('playwright')

const args = process.argv.slice(2)
const only = args.find((a) => !a.startsWith('--'))
const shots = args.includes('--shots')
const port = 5199
const server = spawn('npx', ['vite', '--config', 'vite.dojo.config.ts', '--port', String(port), '--strictPort'], {
  stdio: ['ignore', 'pipe', 'inherit'],
})
await new Promise((resolve) => server.stdout.on('data', (d) => String(d).includes('Local') && resolve()))

let failed = 0
try {
  const browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 900, height: 1200 } })
  page.on('pageerror', (e) => console.error('page error:', e.message))
  await page.goto(`http://localhost:${port}/verify.html${only ? `?only=${only}` : ''}`)
  await page.waitForFunction(() => window.__report, null, { timeout: 600_000, polling: 500 })
  const report = await page.evaluate(() => window.__report)
  for (const { id, solution, starter } of report) {
    const bad = solution.results.filter((r) => r.status === 'fail')
    const starterPasses = starter.results.every((r) => r.status !== 'fail')
    const ok = !bad.length && !starterPasses && !solution.errors.length
    if (!ok) failed++
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${id}`)
    for (const r of bad) console.log(`        solution fails: ${r.label}${r.note ? ` (${r.note})` : ''}`)
    for (const r of solution.results.filter((r) => r.status === 'skip')) console.log(`        skipped: ${r.label}`)
    for (const e of solution.errors) console.log(`        solution error: ${e}`)
    if (starterPasses) console.log('        starter already passes every check')
    if (process.env.VERBOSE) for (const r of starter.results) console.log(`        starter ${r.status}: ${r.label}`)
  }
  if (shots) {
    mkdirSync('dist-dojo-shots', { recursive: true })
    const { CHALLENGE_IDS } = await page.evaluate(async () => ({ CHALLENGE_IDS: window.__report.map((r) => r.id) }))
    for (const id of CHALLENGE_IDS) {
      await page.goto(`http://localhost:${port}/verify.html?only=${id}&shot=1`)
      await page.waitForFunction(() => window.__report, null, { timeout: 60_000 })
      await page.locator('#frame').screenshot({ path: `dist-dojo-shots/${id}.png` })
    }
  }
  await browser.close()
} finally {
  server.kill()
}
console.log(failed ? `\n${failed} challenge(s) need work` : '\nAll challenges verified')
process.exit(failed ? 1 : 0)
