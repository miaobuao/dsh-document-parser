import { LiteParse } from '@llamaindex/liteparse'
import type { FileSystem, FsTarget } from '@deepseek-ai/dsh-fs'
import type { DocumentParserArgs, DocumentParserResult } from './types.js'

export function createParserOptions(
	args: DocumentParserArgs,
): ConstructorParameters<typeof LiteParse>[0] {
	return {
		outputFormat: args.output_format ?? 'markdown',
		imageMode: 'placeholder',
		extractImages: false,
		extractLinks: true,
		ocrEnabled: args.ocr_enabled ?? true,
		ocrLanguage: args.ocr_language ?? 'eng',
		targetPages: args.target_pages,
		continueOnPageError: true,
		quiet: true,
	}
}

export async function parseDocument(
	fs: FileSystem,
	target: FsTarget,
	args: DocumentParserArgs,
): Promise<DocumentParserResult> {
	const parser = new LiteParse(createParserOptions(args))
	const result = await parser.parse(fs.processPath(target))
	return {
		path: target.displayPath,
		total_pages: result.totalPages,
		parsed_pages: result.pages.length,
		text: result.text,
		page_errors: result.pageErrors.map((error) => ({
			page_num: error.pageNum,
			message: error.message,
		})),
	}
}
