import { ipcMain, BrowserWindow, dialog } from 'electron'
import { writeFile } from 'fs/promises'

export function setupExportIpc(): void {
  ipcMain.handle('export:pdf', async (_event, htmlContent: string) => {
    const window = BrowserWindow.getFocusedWindow()
    if (!window) return false

    const result = await dialog.showSaveDialog(window, {
      defaultPath: 'document.pdf',
      filters: [{ name: 'PDF Files', extensions: ['pdf'] }]
    })

    if (result.canceled || !result.filePath) return false

    // Create a hidden window to render the preview HTML for PDF
    const pdfWindow = new BrowserWindow({
      show: false,
      width: 800,
      height: 600,
      webPreferences: { sandbox: true }
    })

    const printCss = `
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          line-height: 1.6;
          color: #333;
          max-width: 100%;
          padding: 20px 40px;
          font-size: 14px;
        }
        pre { background: #f5f5f5; padding: 12px; border-radius: 4px; overflow-x: auto; }
        code { background: #f5f5f5; padding: 2px 4px; border-radius: 3px; font-size: 0.9em; }
        pre code { background: none; padding: 0; }
        table { border-collapse: collapse; width: 100%; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background: #f5f5f5; }
        blockquote { border-left: 4px solid #ddd; margin: 0; padding-left: 16px; color: #666; }
        img { max-width: 100%; }
        h1, h2, h3, h4, h5, h6 { margin-top: 1.5em; margin-bottom: 0.5em; }
        hr { border: none; border-top: 1px solid #ddd; margin: 2em 0; }
      </style>
    `

    const fullHtml = `<!DOCTYPE html><html><head><meta charset="utf-8">${printCss}</head><body>${htmlContent}</body></html>`

    await pdfWindow.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(fullHtml)}`)

    const pdfBuffer = await pdfWindow.webContents.printToPDF({
      printBackground: false,
      margins: { top: 0.5, bottom: 0.5, left: 0.5, right: 0.5 }
    })

    await writeFile(result.filePath, pdfBuffer)
    pdfWindow.destroy()

    return true
  })
}
