export function preserveEditedText(block, text) {
  if (text === block.text) return block.html || ''
  let escapeHtml = (e) => e.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  let prefix = 0
  let previous = block.text || ''
  let next = text || ''
  for (; prefix < previous.length && prefix < next.length && previous[prefix] === next[prefix];) prefix++
  let suffix = 0
  for (
    ;
    suffix < previous.length - prefix &&
    suffix < next.length - prefix &&
    previous[previous.length - 1 - suffix] === next[next.length - 1 - suffix];
  )
    suffix++
  let removed = previous.slice(prefix, suffix ? previous.length - suffix : void 0)
  let inserted = next.slice(prefix, suffix ? next.length - suffix : void 0)
  let escapedText = escapeHtml(removed)
  return escapedText && (block.html || '').includes(escapedText)
    ? block.html.replace(escapedText, escapeHtml(inserted).replace(/\n/g, '<br>'))
    : next
        .split(/\n\s*\n/)
        .map((e) => '<p>' + escapeHtml(e).replace(/\n/g, '<br>') + '</p>')
        .join('')
}
