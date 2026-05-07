export function formatFileSize(bytes: number): string {
  const KB = 1024
  const MB = KB * 1024

  if (bytes < MB) {
    const sizeInKB = bytes / KB
    return sizeInKB < 1000
      ? `${sizeInKB.toFixed(2)} KB`
      : `${(sizeInKB / KB).toFixed(2)} MB`
  }

  return `${(bytes / MB).toFixed(2)} MB`
}

export const mb = (size: number) => {
  return size * 1024 * 1024
}

export const downloadFile = (data: any, options: DownloadFileOptions = {}) => {
  const { type = "text/csv", filename = "table.csv" } = options

  const blob = new Blob([data], { type })
  const downloadUrl = window.URL.createObjectURL(blob)

  // Create a temporary <a> element to trigger the download
  const a = document.createElement("a")
  a.href = downloadUrl
  a.download = filename // Set the file name
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)

  // Revoke the Blob URL to free up memory
  window.URL.revokeObjectURL(downloadUrl)
}
interface DownloadFileOptions {
  type?: string
  filename?: string
}
 