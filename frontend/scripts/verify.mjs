import { spawnSync } from 'node:child_process'

for (const args of [
  ['--test', 'tests/site-behavior.test.js'],
  ['node_modules/vite/bin/vite.js', 'build'],
  ['node_modules/oxlint/bin/oxlint', '--deny-warnings'],
]) {
  const result = spawnSync(process.execPath, args, { stdio: 'inherit' })
  if (result.error) console.error(result.error)
  if (result.status !== 0) process.exit(result.status || 1)
}
