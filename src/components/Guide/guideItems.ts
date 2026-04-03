export interface GuideItem {
  label: string
  syntax: string
  hint: string
  template: string
  cursorOffset?: number
  wrap?: {
    before: string
    after: string
  }
}

export const guideItems: GuideItem[] = [
  {
    label: 'H1',
    syntax: '#',
    hint: '# Heading 1',
    template: '# Heading\n',
    cursorOffset: 2,
  },
  {
    label: 'H2',
    syntax: '##',
    hint: '## Heading 2',
    template: '## Heading\n',
    cursorOffset: 3,
  },
  {
    label: 'H3',
    syntax: '###',
    hint: '### Heading 3',
    template: '### Heading\n',
    cursorOffset: 4,
  },
  {
    label: 'Bold',
    syntax: '**text**',
    hint: '**bold text**',
    template: '**bold**',
    cursorOffset: 2,
    wrap: { before: '**', after: '**' },
  },
  {
    label: 'Italic',
    syntax: '*text*',
    hint: '*italic text*',
    template: '*italic*',
    cursorOffset: 1,
    wrap: { before: '*', after: '*' },
  },
  {
    label: 'Strikethrough',
    syntax: '~~text~~',
    hint: '~~strikethrough~~',
    template: '~~text~~',
    cursorOffset: 2,
    wrap: { before: '~~', after: '~~' },
  },
  {
    label: 'Link',
    syntax: '[text](url)',
    hint: '[text](url)',
    template: '[link text](url)',
    cursorOffset: 1,
    wrap: { before: '[', after: '](url)' },
  },
  {
    label: 'Image',
    syntax: '![alt](path)',
    hint: '![alt](path)',
    template: '![alt text](image.png)',
    cursorOffset: 2,
  },
  {
    label: 'Inline Code',
    syntax: '`code`',
    hint: '`code`',
    template: '`code`',
    cursorOffset: 1,
    wrap: { before: '`', after: '`' },
  },
  {
    label: 'Code Block',
    syntax: '```...```',
    hint: '```language\\ncode\\n```',
    template: '```\n\n```\n',
    cursorOffset: 4,
  },
  {
    label: 'Unordered List',
    syntax: '- item',
    hint: '- item',
    template: '- Item 1\n- Item 2\n- Item 3\n',
    cursorOffset: 2,
  },
  {
    label: 'Ordered List',
    syntax: '1. item',
    hint: '1. item',
    template: '1. Item 1\n2. Item 2\n3. Item 3\n',
    cursorOffset: 3,
  },
  {
    label: 'Task List',
    syntax: '- [ ] task',
    hint: '- [ ] task',
    template: '- [ ] Task 1\n- [ ] Task 2\n- [x] Done\n',
    cursorOffset: 6,
  },
  {
    label: 'Blockquote',
    syntax: '> quote',
    hint: '> quote',
    template: '> Quote\n',
    cursorOffset: 2,
    wrap: { before: '> ', after: '' },
  },
  {
    label: 'Table',
    syntax: '| a | b |',
    hint: '| col | col |',
    template: '| Column 1 | Column 2 | Column 3 |\n| -------- | -------- | -------- |\n| Cell     | Cell     | Cell     |\n',
    cursorOffset: 2,
  },
  {
    label: 'Horizontal Rule',
    syntax: '---',
    hint: '---',
    template: '\n---\n\n',
    cursorOffset: 5,
  },
  {
    label: 'Footnote',
    syntax: '[^1]',
    hint: '[^1] ... [^1]: text',
    template: 'Text with footnote[^1]\n\n[^1]: Footnote content\n',
    cursorOffset: 19,
  },
  {
    label: '@mention',
    syntax: '@user',
    hint: '@username (GitHub-style)',
    template: '@username',
    cursorOffset: 1,
  },
  {
    label: '#issue',
    syntax: '#123',
    hint: '#123 (GitHub-style issue ref)',
    template: '#123',
    cursorOffset: 1,
  },
]
