export function basename(filePath: string): string {
  return filePath.replace(/^.*[\\/]/, '')
}

export function dirname(filePath: string): string {
  const normalized = filePath.replace(/\\/g, '/')
  const lastSlash = normalized.lastIndexOf('/')
  return lastSlash >= 0 ? normalized.slice(0, lastSlash) : ''
}

export function toFileUrl(filePath: string): string {
  const normalized = filePath.replace(/\\/g, '/')
  const absolutePath = normalized.startsWith('/') ? normalized : `/${normalized}`
  return encodeURI(`file://${absolutePath}`)
}

export function resolveRelativeFileUrl(documentPath: string, relativePath: string): string {
  const baseDirectory = dirname(documentPath)
  const normalizedRelativePath = relativePath.replace(/\\/g, '/')
  return new URL(normalizedRelativePath, `${toFileUrl(baseDirectory)}/`).toString()
}
