import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(fileURLToPath(import.meta.url)).replace(/\/scripts$/, '')
const tsconfig = join(root, 'tsconfig.json')
const source = join(root, 'src')
const tsc = join(root, 'node_modules', 'typescript', 'bin', 'tsc')

// Published packages contain the compiled lib/ output and omit source files.
// Only build when this is a source checkout with local TypeScript available.
if (existsSync(tsconfig) && existsSync(source) && existsSync(tsc)) {
	execFileSync(process.execPath, [tsc, '-p', tsconfig], { stdio: 'inherit' })
}
