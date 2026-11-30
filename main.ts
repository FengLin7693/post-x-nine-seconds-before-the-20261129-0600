import { copyFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

const repository = process.env.MAKEFUN_BOT_DIR ?? '/bot'
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output'
const manifest = 'POST.json'

mkdirSync(output, { recursive: true })
copyFileSync(join(repository, manifest), join(output, manifest))
