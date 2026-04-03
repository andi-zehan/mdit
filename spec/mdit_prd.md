# PRD: mdit — Markdown Editor and Viewer

## 1. Introduction / Overview

mdit is a cross-platform desktop application for creating, opening, editing, viewing, and saving Markdown files. It is intended to feel similar to Windows Notepad for simple local file editing, but specialized for Markdown.

The app uses a split layout with:
- an **editor pane on the left**
- a **rendered Markdown preview pane on the right**
- a **clickable Markdown guide at the bottom**

The primary purpose of mdit is to give users a simple, local, keyboard-friendly Markdown editor that also helps them learn and apply Markdown syntax without needing external documentation.

mdit should support standard Markdown plus practical GitHub Flavored Markdown (GFM) extensions, while staying lightweight and easy for casual users and technical users alike.

## 2. Goals

1. Allow users to create, open, edit, preview, and save local Markdown files in a simple desktop application.
2. Provide a side-by-side editing and preview experience that makes Markdown easier to write and understand.
3. Include a visible built-in Markdown guide that users can click to insert or wrap Markdown syntax in the editor.
4. Offer core text-editing behaviors users expect from a simple editor, similar to Windows Notepad, but focused on Markdown files.
5. Keep the application fully offline.
6. Ensure the UI is usable with keyboard-first workflows and works correctly with standard OS keyboard behavior, including German keyboard layouts.
7. Support practical Markdown rendering features commonly expected by users, including tables, task lists, fenced code blocks, syntax highlighting in preview, local images, and PDF export.
8. Keep v1 intentionally small and focused by excluding collaboration, cloud sync, Git integration, plugins, AI features, WYSIWYG editing, and mobile support.

## 3. Target Users

### Primary users
- Casual users who want a simple replacement for Notepad when working with Markdown files.
- Developers, technical writers, and other technical users who want a lightweight local Markdown editor with preview.

### User needs
- Quickly open and edit `.md` files.
- See how Markdown will render while writing.
- Learn Markdown syntax from an always-available guide.
- Use familiar file and edit operations.
- Work offline without accounts or cloud dependencies.

## 4. User Stories

1. As a casual user, I want to open a Markdown file and edit it in a simple app so that I can work with `.md` files without using a complex developer tool.
2. As a user new to Markdown, I want a visible guide of Markdown formatting options so that I can learn the syntax while writing.
3. As a user, I want to click formatting options in the guide so that the correct Markdown syntax is inserted into my document without memorizing it.
4. As a user, I want selected text to be wrapped with Markdown syntax when possible so that formatting is faster.
5. As a technical user, I want a rendered preview next to the editor so that I can check the output while I write.
6. As a user, I want the preview to support common Markdown extensions so that my document renders as expected.
7. As a user, I want to refresh the preview with a keyboard shortcut so that I can control rendering when I do not want constant live updates.
8. As a user, I want recent files so that I can reopen documents quickly.
9. As a user, I want the app to show whether my file has unsaved changes so that I do not accidentally lose work.
10. As a user, I want core text editing tools like find, replace, word wrap, and zoom so that the app feels complete for everyday editing.
11. As a user, I want local images referenced in my Markdown to render in preview so that I can verify the document visually.
12. As a user, I want to export my Markdown as PDF so that I can share or print the rendered document.

## 5. Functional Requirements

### 5.1 Application scope and platform
1. The system must be a **cross-platform desktop application**.
2. The system must work fully offline for all core editing, preview, and export features.
3. The system must focus on local Markdown file workflows only.

### 5.2 File support and document lifecycle
4. The system must allow users to create a new untitled document.
5. The system must allow users to open existing local Markdown files.
6. The system must allow users to edit an open document.
7. The system must allow users to save the current document.
8. The system must allow users to save a document under a new name or location.
9. The system must support the file extensions `.md` and `.markdown`.
10. The system must start with an empty untitled document on startup.
11. The system must support a single application window in v1.
12. The system must maintain a recent files list.
13. The system must visually indicate when the current document has unsaved changes.
14. The system must not auto-save in v1 unless later added as a future enhancement.
15. The system must not include crash recovery in v1 unless later added as a future enhancement.

### 5.3 Main layout
16. The system must show a vertically split main workspace.
17. The left pane must be the Markdown editor.
18. The right pane must be the rendered preview.
19. The user must be able to drag the divider between the editor pane and preview pane to resize them.
20. The bottom area must display a Markdown guide that is visible within the main window.
21. The Markdown guide must be collapsible and expandable.

### 5.4 Editor behavior
22. The editor must support plain text editing optimized for Markdown.
23. The editor must support syntax highlighting.
24. The editor must support line numbers.
25. The editor must highlight the current line.
26. The editor must support soft wrap.
27. The editor must support showing invisible characters.
28. The editor must support light theme and dark theme.
29. The editor must support configurable font size.
30. The editor must support configurable font family.
31. The editor must support standard OS keyboard input behavior.
32. The editor must not break expected typing behavior for standard German keyboard layouts.

### 5.5 Preview behavior
33. The preview must render Markdown in the right pane.
34. The preview must support standard Markdown plus practical GFM-style extensions.
35. The preview must support tables.
36. The preview must support task lists.
37. The preview must support fenced code blocks.
38. The preview must support syntax highlighting for code blocks.
39. The preview must render linked local images when the referenced file path is valid and accessible.
40. The preview must open links in the user’s external browser.
41. The preview must disable raw HTML rendering.
42. The preview must prioritize good Markdown rendering behavior over matching GitHub’s exact visual styling.
43. The preview must support **manual refresh by keyboard shortcut**.
44. The application should provide an optional setting to enable live preview updates with a short delay.
45. When live preview is disabled, the preview must only update when the user performs the refresh action or another explicit refresh trigger defined by the application.

### 5.6 Markdown guide behavior
46. The system must include a clickable Markdown guide in the bottom area.
47. The guide must include all of the following formatting/actions:
   - headings
   - bold
   - italic
   - strikethrough
   - links
   - images
   - inline code
   - code blocks
   - lists
   - task lists
   - blockquotes
   - tables
   - horizontal rules
   - footnotes
   - GitHub-style mentions/issues/PR-style syntax where practical as reference text
48. Clicking a guide item must insert the corresponding Markdown syntax into the editor.
49. If text is selected and the chosen format supports wrapping, clicking the guide item must wrap the selected text instead of only inserting a template.
50. If no text is selected, clicking a guide item must insert a sensible Markdown template at the cursor position.
51. The guide must be clickable with a mouse or trackpad.
52. The guide may also show short examples or syntax hints, provided the area remains compact and readable.

### 5.7 Editing commands and utilities
53. The system must provide New, Open, Save, and Save As actions.
54. The system must provide Undo and Redo.
55. The system must provide Cut, Copy, Paste, and Select All.
56. The system must provide Find.
57. The system must provide Replace.
58. The system must support Word Wrap.
59. The system must support Zoom In, Zoom Out, and Reset Zoom.
60. The system must include a status bar.
61. The status bar must show current line and column.
62. The status bar must show current file type.
63. The status bar must show unsaved state.

### 5.8 Spellcheck
64. The editor must include spellcheck in v1.
65. Spellcheck must display inline misspelling indicators such as red underlines.
66. Spellcheck language support in v1 must be English only.
67. Right-click spelling suggestions are out of scope for v1.
68. A future version may expand spellcheck language support.

### 5.9 Export
69. The system must allow the user to export the rendered document to PDF.
70. PDF export must use the rendered Markdown view, not the raw Markdown source.
71. HTML export is out of scope for v1.

### 5.10 Keyboard shortcuts
72. The system must support standard file and edit keyboard shortcuts expected in desktop text editors.
73. The system must include a keyboard shortcut for refreshing the preview.
74. Keyboard shortcuts must follow normal desktop conventions as closely as practical for the target OS.
75. Keyboard behavior must rely on standard OS handling rather than custom keyboard remapping.

## 6. Non-Goals (Out of Scope)

The following are explicitly out of scope for v1:
- real-time collaboration
- cloud sync
- Git integration
- plugin system
- AI writing features
- WYSIWYG editing
- mobile app
- multiple windows
- reopening the last file on startup
- raw HTML rendering in preview
- HTML export
- drag-and-drop image insertion into the editor
- advanced image attachment management
- support for arbitrary non-Markdown file types
- right-click spelling suggestions
- localization beyond English UI in v1

## 7. Design Considerations

- The design should be **hybrid minimal**: mostly simple and utility-like, but slightly more modern than classic Notepad.
- The app should feel lightweight and uncluttered.
- The split layout should make both editor and preview readable at normal desktop window sizes.
- The bottom guide should remain easy to discover but should not consume too much vertical space.
- The app should support both light and dark themes.
- The UI text in v1 should be English only.
- Keyboard-first usage should be considered throughout the design.

## 8. Technical Considerations

- No technology stack was mandated by the user.
- The implementation should use a Markdown parser and renderer that supports standard Markdown plus GFM-style features such as tables, task lists, and fenced code blocks.
- The implementation should explicitly disable raw HTML rendering in preview for safety and consistency.
- The preview should render local images from file paths when those files are available.
- PDF export should be based on the rendered preview layer.
- Because the app is offline-first and cross-platform, implementation choices should avoid unnecessary online dependencies.
- Shortcut handling should preserve native OS behavior and avoid introducing custom behavior that could break common keyboard layouts.

## 9. Acceptance Criteria

1. A user can create a new untitled Markdown document, type content, and save it as a local `.md` or `.markdown` file.
2. A user can open an existing local Markdown file and edit it.
3. The app displays a left editor pane and a right preview pane in a vertical split layout.
4. The user can resize the editor and preview panes by dragging the divider.
5. The preview correctly renders common Markdown elements, including headings, lists, links, blockquotes, code blocks, tables, task lists, and local images.
6. Raw HTML written in the Markdown source does not render in the preview.
7. The bottom Markdown guide is visible and collapsible.
8. Clicking a guide item inserts Markdown syntax at the cursor when no text is selected.
9. Clicking a guide item wraps selected text when that format supports wrapping.
10. The app provides recent files.
11. The app provides find and replace in the editor.
12. The app provides word wrap and zoom controls.
13. The app provides line numbers, syntax highlighting, current-line highlight, and invisible-character display.
14. The app shows a dirty/unsaved indicator when the document has unsaved changes.
15. The status bar shows line/column, file type, and unsaved state.
16. Spellcheck underlines misspelled English words in the editor.
17. The user can manually refresh the preview with a keyboard shortcut.
18. The app can export the rendered document as PDF.
19. The app works fully offline for its core features.
20. Standard keyboard input works as expected, including on systems using German keyboard layouts.

## 10. Success Metrics

1. Users can use mdit as a practical replacement for Notepad when working with Markdown files.
2. Users can learn and apply Markdown syntax using the built-in guide without needing external references.
3. Users perceive the Markdown rendering as accurate and useful for everyday writing.
4. The app starts quickly and remains responsive for typical Markdown documents up to a few MB.
5. File open/save operations are stable and predictable.

## 11. Assumptions

These assumptions were made from the user’s answers and should be treated as product decisions unless changed later:

1. The app is intended for typical Markdown documents up to a few megabytes, not extremely large files.
2. PDF export is required in v1, but HTML export is not.
3. Live preview is optional and should be a setting, while manual refresh remains the primary/default behavior.
4. GitHub compatibility is desired mainly at the syntax/feature level, not as an exact visual clone of GitHub.
5. Spellcheck is included in v1, but only as basic inline underlining and only for English.
6. German keyboard support means normal OS keyboard behavior must work correctly; it does not require German UI or German spellcheck in v1.

## 12. Open Questions

1. Which exact keyboard shortcut should refresh the preview on each target platform?
2. Should live preview be enabled once per app globally, or configurable per document/session?
3. Should recent files show only successfully opened files, or also recent untitled/saved-as documents?
4. Should the status bar also show file encoding or line ending style, or is that unnecessary for v1?
5. How closely should mentions/issues/PR-style syntax in the guide map to actual rendered behavior when no repository context exists?
6. Should spellcheck be toggleable in settings in v1, or always enabled?
7. Should PDF export preserve theme styling from preview, or always use a print-friendly export style?

## 13. Future Enhancements (Not in v1)

Possible future enhancements include:
- multiple tabs
- multiple windows
- auto-save
- crash recovery
- drag-and-drop file opening
- drag-and-drop image insertion
- HTML export
- additional spellcheck languages such as German
- customizable keyboard shortcuts
- optional GitHub-like preview theme
- synchronized scrolling between editor and preview
- clickable preview-to-source navigation
- richer settings and preferences

