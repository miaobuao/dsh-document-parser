import type { Context } from '@deepseek-ai/cordis'
import { registerDocumentParserTool } from './tool.js'

export const name = 'document-parser'
export const inject = ['tools', 'fs']

export function apply(ctx: Context): void {
	registerDocumentParserTool(ctx)
}
