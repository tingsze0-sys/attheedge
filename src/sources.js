// Each size is capped on the long edge. A browser's srcset descriptor is
// always the pixel width, including for vertical posters and phone mockups.
export function lfReaderSources(src, srcSet, width, height) {
  const [path, query] = src.split('?')
  const params = new URLSearchParams(query)
  width = Number(params.get('width')) || width
  height = Number(params.get('height')) || height
  const original = { original: src, srcSet, width, height }
  if (!width || !height || !query || srcSet || !/^\/media\/[\w-]+\.(png|jpe?g)$/i.test(path)) {
    return original
  }
  const limit = Math.max(width, height)
  const variants = [512, 1024, 2048, 4096]
    .filter((size) => size < limit)
    .map(
      (size) =>
        path.replace('/media/', '/media/' + size + '/') + ' ' + Math.round((width * size) / limit) + 'w',
    )
  if (variants.length) {
    if (limit <= 4096) variants.push(path + ' ' + width + 'w')
    original.srcSet = variants.join(', ')
  }
  return original
}
