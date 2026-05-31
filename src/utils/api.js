export function buildImagesUrl(page = 1, limit = 9) {
  return `https://picsum.photos/v2/list?page=${page}&limit=${limit}`
}
