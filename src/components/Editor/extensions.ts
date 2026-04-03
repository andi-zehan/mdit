import { EditorView, keymap, highlightSpecialChars, highlightActiveLine, lineNumbers, highlightActiveLineGutter } from '@codemirror/view'
import { EditorState } from '@codemirror/state'
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands'
import { markdown, markdownLanguage } from '@codemirror/lang-markdown'
import { languages } from '@codemirror/language-data'
import { syntaxHighlighting, defaultHighlightStyle, indentOnInput, bracketMatching, HighlightStyle } from '@codemirror/language'
import { closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete'
import { searchKeymap, highlightSelectionMatches } from '@codemirror/search'
import { tags } from '@lezer/highlight'

interface ExtensionConfig {
  theme: 'light' | 'dark'
  wordWrap: boolean
  showInvisibles: boolean
  fontSize: number
  fontFamily: string
  onContentChange: (content: string) => void
  onCursorChange: (line: number, col: number) => void
}

const darkHighlightStyle = HighlightStyle.define([
  { tag: tags.heading1, color: '#569cd6', fontWeight: 'bold', fontSize: '1.4em' },
  { tag: tags.heading2, color: '#569cd6', fontWeight: 'bold', fontSize: '1.2em' },
  { tag: tags.heading3, color: '#569cd6', fontWeight: 'bold', fontSize: '1.1em' },
  { tag: [tags.heading4, tags.heading5, tags.heading6], color: '#569cd6', fontWeight: 'bold' },
  { tag: tags.strong, color: '#ce9178', fontWeight: 'bold' },
  { tag: tags.emphasis, color: '#ce9178', fontStyle: 'italic' },
  { tag: tags.strikethrough, textDecoration: 'line-through', color: '#808080' },
  { tag: tags.link, color: '#4da6ff', textDecoration: 'underline' },
  { tag: tags.url, color: '#4da6ff' },
  { tag: tags.monospace, color: '#d7ba7d', background: '#333333', borderRadius: '3px' },
  { tag: tags.quote, color: '#608b4e', fontStyle: 'italic' },
  { tag: tags.list, color: '#d4d4d4' },
  { tag: tags.meta, color: '#808080' },
  { tag: tags.processingInstruction, color: '#808080' },
])

const lightHighlightStyle = HighlightStyle.define([
  { tag: tags.heading1, color: '#0550ae', fontWeight: 'bold', fontSize: '1.4em' },
  { tag: tags.heading2, color: '#0550ae', fontWeight: 'bold', fontSize: '1.2em' },
  { tag: tags.heading3, color: '#0550ae', fontWeight: 'bold', fontSize: '1.1em' },
  { tag: [tags.heading4, tags.heading5, tags.heading6], color: '#0550ae', fontWeight: 'bold' },
  { tag: tags.strong, color: '#953800', fontWeight: 'bold' },
  { tag: tags.emphasis, color: '#953800', fontStyle: 'italic' },
  { tag: tags.strikethrough, textDecoration: 'line-through', color: '#808080' },
  { tag: tags.link, color: '#0066cc', textDecoration: 'underline' },
  { tag: tags.url, color: '#0066cc' },
  { tag: tags.monospace, color: '#9a6700', background: '#f5f5f5', borderRadius: '3px' },
  { tag: tags.quote, color: '#116329', fontStyle: 'italic' },
  { tag: tags.list, color: '#1a1a1a' },
  { tag: tags.meta, color: '#808080' },
  { tag: tags.processingInstruction, color: '#808080' },
])

const darkTheme = EditorView.theme({
  '&': { backgroundColor: '#1e1e1e', color: '#d4d4d4' },
  '.cm-content': { caretColor: '#d4d4d4' },
  '.cm-cursor': { borderLeftColor: '#d4d4d4' },
  '& .cm-content::selection, & .cm-content ::selection, & .cm-line::selection, & .cm-line ::selection': {
    backgroundColor: 'rgba(79, 134, 198, 0.32)',
    color: '#f5fbff'
  },
  '&.cm-focused .cm-content::selection, &.cm-focused .cm-content ::selection, &.cm-focused .cm-line::selection, &.cm-focused .cm-line ::selection': {
    backgroundColor: '#4f86c6',
    color: '#ffffff'
  },
  '.cm-activeLine': { backgroundColor: '#2a2d2e' },
  '.cm-activeLineGutter': { backgroundColor: '#2a2d2e' },
  '.cm-gutters': { backgroundColor: '#1e1e1e', color: '#858585', borderRight: '1px solid #404040' },
  '.cm-lineNumbers .cm-gutterElement': { color: '#858585' },
  '.cm-foldPlaceholder': { backgroundColor: '#333', color: '#ddd' },
  '.cm-searchMatch': { backgroundColor: '#515c6a' },
  '.cm-selectionMatch': { backgroundColor: '#3a3d41' },
}, { dark: true })

const lightTheme = EditorView.theme({
  '&': { backgroundColor: '#ffffff', color: '#1a1a1a' },
  '.cm-content': { caretColor: '#1a1a1a' },
  '.cm-cursor': { borderLeftColor: '#1a1a1a' },
  '& .cm-content::selection, & .cm-content ::selection, & .cm-line::selection, & .cm-line ::selection': {
    backgroundColor: 'rgba(125, 183, 255, 0.35)',
    color: '#0f2940'
  },
  '&.cm-focused .cm-content::selection, &.cm-focused .cm-content ::selection, &.cm-focused .cm-line::selection, &.cm-focused .cm-line ::selection': {
    backgroundColor: '#0b6dff',
    color: '#ffffff'
  },
  '.cm-activeLine': { backgroundColor: '#f5f5f5' },
  '.cm-activeLineGutter': { backgroundColor: '#f5f5f5' },
  '.cm-gutters': { backgroundColor: '#ffffff', color: '#999', borderRight: '1px solid #d0d0d0' },
  '.cm-lineNumbers .cm-gutterElement': { color: '#999' },
  '.cm-searchMatch': { backgroundColor: '#ffdf5d' },
  '.cm-selectionMatch': { backgroundColor: '#e8e8e8' },
})

export function createExtensions(config: ExtensionConfig) {
  const extensions = [
    // Core
    lineNumbers(),
    highlightActiveLineGutter(),
    highlightActiveLine(),
    EditorState.allowMultipleSelections.of(true),
    indentOnInput(),
    bracketMatching(),
    closeBrackets(),
    highlightSelectionMatches(),
    history(),

    // Markdown
    markdown({
      base: markdownLanguage,
      codeLanguages: languages
    }),

    // Theme
    config.theme === 'dark' ? darkTheme : lightTheme,
    syntaxHighlighting(config.theme === 'dark' ? darkHighlightStyle : lightHighlightStyle),
    syntaxHighlighting(defaultHighlightStyle, { fallback: true }),
    EditorView.contentAttributes.of({
      spellcheck: 'true',
      autocorrect: 'on',
      autocapitalize: 'off',
      writingsuggestions: 'true',
      translate: 'no'
    }),

    // Font
    EditorView.theme({
      '.cm-content': {
        fontFamily: config.fontFamily,
        fontSize: `${config.fontSize}px`,
        lineHeight: '1.6',
      },
      '.cm-gutters': {
        fontFamily: config.fontFamily,
        fontSize: `${config.fontSize}px`,
      }
    }),

    // Keymaps
    keymap.of([
      ...closeBracketsKeymap,
      ...defaultKeymap,
      ...searchKeymap,
      ...historyKeymap,
      indentWithTab,
    ]),

    // Content change listener
    EditorView.updateListener.of((update) => {
      if (update.docChanged) {
        config.onContentChange(update.state.doc.toString())
      }
      // Cursor position
      const pos = update.state.selection.main.head
      const line = update.state.doc.lineAt(pos)
      config.onCursorChange(line.number, pos - line.from + 1)
    }),
  ]

  // Word wrap
  if (config.wordWrap) {
    extensions.push(EditorView.lineWrapping)
  }

  // Show invisible characters
  if (config.showInvisibles) {
    extensions.push(highlightSpecialChars())
    extensions.push(
      EditorView.theme({
        '.cm-content': {
          // CSS to show whitespace via pseudo-elements isn't clean in CM6,
          // but highlightSpecialChars handles control chars.
          // For spaces/tabs we add a decoration extension:
        }
      })
    )
  }

  return extensions
}
