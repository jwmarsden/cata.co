import type { marked as Marked } from 'marked';

// Links to /moo load it as a full page, as the nav bar's does: hovering would
// otherwise preload it, and its stylesheets would take over the page.
export function registerMooLinks(marked: typeof Marked) {
	marked.use({
		renderer: {
			link(token) {
				if (!/^\/moo(?:[/?#]|$)/.test(token.href)) return false;
				const attr = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
				const title = token.title ? ` title="${attr(token.title)}"` : '';
				return `<a href="${attr(token.href)}"${title} data-sveltekit-reload>${this.parser.parseInline(token.tokens)}</a>`;
			},
		},
	});
}
