import type { DocumentParserArgs } from './types.js'

export function validateDocumentParserArgs(args: DocumentParserArgs): void {
	if (args.file_path.trim().length === 0) {
		throw new Error('file_path must be a non-empty string')
	}
	if (args.target_pages !== undefined && !isPageSelection(args.target_pages)) {
		throw new Error('target_pages must look like "1-5,10"')
	}
	if (args.ocr_language !== undefined && args.ocr_language.trim().length === 0) {
		throw new Error('ocr_language must be a non-empty string')
	}
}

function isPageSelection(value: string): boolean {
	return /^(?:[1-9]\d*)(?:-(?:[1-9]\d*))?(?:,(?:[1-9]\d*)(?:-(?:[1-9]\d*))?)*$/.test(value)
}
