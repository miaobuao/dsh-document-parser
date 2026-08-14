import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'

if (existsSync(join(process.cwd(), '.git'))) {
	execFileSync('lefthook', ['install'], { stdio: 'inherit' })
}
