import { EditorView } from '@codemirror/view'
import { type GuideItem } from '../components/Guide/guideItems'

export function applyGuideItem(view: EditorView, item: GuideItem): boolean {
  const { state } = view
  const selection = state.selection.main
  const hasSelection = !selection.empty
  const selectedText = hasSelection ? state.sliceDoc(selection.from, selection.to) : ''

  let insert: string
  let cursorOffset: number

  if (hasSelection && item.wrap) {
    insert = item.wrap.before + selectedText + item.wrap.after
    cursorOffset = insert.length
  } else {
    insert = item.template
    cursorOffset = item.cursorOffset ?? item.template.length
  }

  view.dispatch({
    changes: {
      from: selection.from,
      to: selection.to,
      insert
    },
    selection: { anchor: selection.from + cursorOffset }
  })

  view.focus()
  return true
}
