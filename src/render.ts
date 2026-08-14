import type { DocumentParserArgs, DocumentParserResult } from './types.js'

export function renderDocumentResult(
	args: DocumentParserArgs,
	result: DocumentParserResult,
): string {
	const summary = [
		'Parsed ' + result.path,
		'pages: ' + result.parsed_pages + '/' + result.total_pages,
	]
	if (args.target_pages !== undefined) summary.push('selection: ' + args.target_pages)
	if (result.page_errors.length > 0) {
		summary.push(
			'page errors: ' +
				result.page_errors
					.map((error) => 'page ' + error.page_num + ': ' + error.message)
					.join('; '),
		)
	}
	return [summary.join(' | '), '', result.text].join('\n')
}
