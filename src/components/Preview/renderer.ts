import MarkdownIt from 'markdown-it'
import footnote from 'markdown-it-footnote'
import taskLists from 'markdown-it-task-lists'
import frontMatter from 'markdown-it-front-matter'
import hljs from 'highlight.js'

type RenderRule = (
  tokens: Array<{
    map: [number, number] | null
    attrSet: (name: string, value: string) => void
  }>,
  idx: number,
  options: any,
  env: any,
  self: {
    renderToken: (tokens: any[], idx: number, options: any) => string
  }
) => string

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function injectSourceLineAttribute(html: string, sourceLine?: number | null): string {
  if (sourceLine === null || sourceLine === undefined) {
    return html
  }

  return html.replace(/^<([a-z0-9-]+)/i, `<$1 data-source-line="${sourceLine}"`)
}

export function createRenderer(): MarkdownIt {
  let frontMatterContent = ''

  const md = new MarkdownIt({
    html: false, // Disable raw HTML rendering for safety
    linkify: true,
    typographer: true,
    breaks: false,
    highlight: (str, lang) => {
      if (lang && hljs.getLanguage(lang)) {
        try {
          return `<pre class="hljs"><code>${hljs.highlight(str, { language: lang, ignoreIllegals: true }).value}</code></pre>`
        } catch {
          // Fall through to escaped output.
        }
      }
      return `<pre class="hljs"><code>${escapeHtml(str)}</code></pre>`
    }
  })

  md.use(taskLists, { enabled: true, label: true })
  md.use(footnote)
  md.use(frontMatter, (fm: string) => {
    frontMatterContent = fm
  })

  const addSourceLineToTokenRule = (ruleName: string) => {
    const original = md.renderer.rules[ruleName] as RenderRule | undefined
    md.renderer.rules[ruleName] = (tokens, idx, options, env, self) => {
      const token = tokens[idx]
      if (token.map) {
        token.attrSet('data-source-line', String(token.map[0]))
      }
      const fallback = original ?? ((items, index, renderOptions, _env, renderer) =>
        renderer.renderToken(items, index, renderOptions))
      return fallback(tokens, idx, options, env, self)
    }
  }

  const addSourceLineToHtmlRule = (ruleName: string) => {
    const original = md.renderer.rules[ruleName] as RenderRule | undefined
    if (!original) return

    md.renderer.rules[ruleName] = (tokens, idx, options, env, self) => {
      const sourceLine = tokens[idx]?.map?.[0]
      const html = original(tokens, idx, options, env, self)
      return injectSourceLineAttribute(html, sourceLine)
    }
  }

  ;[
    'paragraph_open',
    'heading_open',
    'blockquote_open',
    'bullet_list_open',
    'ordered_list_open',
    'list_item_open',
    'table_open',
    'hr'
  ].forEach(addSourceLineToTokenRule)

  ;['fence', 'code_block'].forEach(addSourceLineToHtmlRule)

  const originalRender = md.render.bind(md)
  md.render = (src: string, env?: unknown) => {
    frontMatterContent = ''
    const html = originalRender(src, env)
    if (frontMatterContent) {
      return `<div class="front-matter">${escapeHtml(frontMatterContent)}</div>${html}`
    }
    return html
  }

  return md
}
