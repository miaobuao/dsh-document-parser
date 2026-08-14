import type { Context } from '@deepseek-ai/cordis'
import '@deepseek-ai/dsh-fs'
import { defineTool } from '@deepseek-ai/dsh-tools'
import { parseDocument } from './parser.js'
import { renderDocumentResult } from './render.js'
import type { DocumentParserResult } from './types.js'
import { validateDocumentParserArgs } from './validation.js'

export function registerDocumentParserTool(ctx: Context): void {
	ctx.tools.register(
		defineTool({
			name: 'parse_document',
			description:
				'Parse a workspace document into Markdown for analysis. Use this for PDF, DOCX, XLSX, PPTX, OpenDocument, and image files. The path must be workspace-relative or inside the current workspace.',
			parameters: {
				file_path: {
					type: 'string',
					required: true,
					description: 'Path of the document relative to the current workspace.',
				},
				target_pages: {
					type: 'string',
					description: 'Optional 1-based page selection such as "1-5,10".',
				},
				ocr_enabled: {
					type: 'boolean',
					description: 'Whether to run OCR. Defaults to true.',
				},
				ocr_language: {
					type: 'string',
					description: 'Tesseract language code, for example "eng" or "chi_sim".',
				},
				output_format: {
					type: 'string',
					enum: ['markdown', 'text', 'json'],
					description: 'Output format. Defaults to markdown.',
				},
			},
			output: {
				schema: {
					type: 'object',
					additionalProperties: false,
					properties: {
						path: { type: 'string', required: true },
						total_pages: { type: 'integer', required: true },
						parsed_pages: { type: 'integer', required: true },
						text: { type: 'string', required: true },
						page_errors: {
							type: 'array',
							required: true,
							items: {
								type: 'object',
								additionalProperties: false,
								properties: {
									page_num: { type: 'integer', required: true },
									message: { type: 'string', required: true },
								},
							},
						},
					},
				},
				render: (args, value) => [{ type: 'text', text: renderDocumentResult(args, value) }],
			},
			async execute(args, exec): Promise<DocumentParserResult> {
				validateDocumentParserArgs(args)
				const target = await ctx.fs.resolve(args.file_path, {
					cwd: exec.agent?.session.header.cwd,
					signal: exec.signal,
				})
				const info = await ctx.fs.stat(target, exec.signal)
				if (info === undefined) {
					throw new Error('cannot parse "' + args.file_path + '": file not found')
				}
				if (info.type !== 'file') {
					throw new Error('cannot parse "' + args.file_path + '": not a regular file')
				}
				return parseDocument(ctx.fs, target, args)
			},
			presentCall: (args) => ({
				card: 'generic',
				title: args.file_path,
				kind: 'other',
				rawInput: args.file_path,
			}),
		}),
	)
}
