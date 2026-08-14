export type DocumentParserArgs = {
	file_path: string
	target_pages?: string
	ocr_enabled?: boolean
	ocr_language?: string
	output_format?: 'markdown' | 'text' | 'json'
}

export type DocumentParserResult = {
	path: string
	total_pages: number
	parsed_pages: number
	text: string
	page_errors: Array<{ page_num: number; message: string }>
}
