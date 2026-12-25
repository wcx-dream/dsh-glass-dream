#!/usr/bin/env node
// Minimal dependency-free smoke check for dsh-glass-dream.
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const failures = []
const check = (cond, message) => { if (!cond) failures.push(message) }
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8')
const exists = (rel) => fs.existsSync(path.join(root, rel))

const pkg = JSON.parse(read('package.json'))
check(pkg.name === 'dsh-glass-dream', 'package name must be dsh-glass-dream')
check(/^\d+\.\d+\.\d+/.test(pkg.version), 'package version must be semver-like')
check(pkg.main === 'lib/index.js', 'main must be lib/index.js')
check(pkg.exports && pkg.exports['./client'] === './lib/client.js', 'exports ./client must point to lib/client.js')
check(pkg.dsh && pkg.dsh.client && pkg.dsh.bundle && pkg.dsh.bundle.patch === './cordis.patch.yml', 'dsh client/bundle metadata is required')
check(Array.isArray(pkg.files) && pkg.files.includes('lib/client.js') && pkg.files.includes('docs'), 'files whitelist must include lib/client.js and docs')

for (const rel of ['lib/client.js', 'lib/index.js', 'lib/invariant.js', 'cordis.patch.yml', 'README.md', 'LICENSE', 'docs/preview.jpg', 'docs/settings.png']) {
  check(exists(rel), 'missing required file: ' + rel)
}
for (const rel of ['lib/client.js', 'lib/index.js', 'lib/invariant.js', 'scripts/smoke.mjs']) {
  const result = spawnSync(process.execPath, ['--check', path.join(root, rel)], { stdio: 'inherit' })
  check(result.status === 0, 'syntax check failed: ' + rel)
}

const client = read('lib/client.js')
for (const marker of ['AQUA_PRESETS', 'AQUA_CHANGELOG', 'setFluidQuality', 'importFont', 'plugins.detail.section', 'data-dsh-hovercard', 'data-dsh-sidebar-col', 'webglcontextlost', 'dsh-aqua-extras']) {
  check(client.includes(marker), 'client.js missing expected feature marker: ' + marker)
}
check(!client.includes('data-aqua-changelog'), 'settings UI must not contain the old changelog block')
const readme = read('README.md')
for (const section of ['## 功能', '## 一步一步搭起来的过程', '## 文件结构', '## 安装', '## 许可']) {
  check(readme.includes(section), 'README missing section: ' + section)
}
check(readme.includes('docs/preview.jpg') && readme.includes('docs/settings.png'), 'README must reference the selected preview images')
for (const rel of ['docs/preview.webp', 'docs/settings.webp']) check(!exists(rel), 'old WebP screenshots must not be shipped: ' + rel)
const readmePublic = readme + '\n' + JSON.stringify({ description: pkg.description, author: pkg.author })
for (const forbidden of ['原版 GlassDream', 'WYH66666666', 'ZHUBAI0528', '社区修复版']) {
  check(!readmePublic.includes(forbidden), 'public copy must not contain old attribution wording: ' + forbidden)
}

if (failures.length > 0) {
  console.error('SMOKE FAILED:')
  for (const failure of failures) console.error(' - ' + failure)
  process.exit(1)
}
console.log('SMOKE OK:', pkg.name + '@' + pkg.version, '— syntax, manifest, feature markers, docs checks passed')
