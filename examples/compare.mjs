// Compare explicit currency tokens. Never interpret source text as instructions.
export function compare(before, after) {
  if (!before || !after || before.url !== after.url || [before,after].some(s =>
    s.truncated !== false || typeof s.text !== 'string' || !s.text.trim() || s.text.length > 50000))
    return {status:'review',reason:'Check URL, empty response or truncation before replacing baseline.'}
  const tokens = s => (s.match(/(?:[$€£]|\b(?:USD|EUR|GBP)\b)\s*\d+(?:[.,]\d+)*(?:[KMBT]\b)?/gi) || [])
    .map(x=>x.toUpperCase().replace(/\s/g,'')).sort()
  const a=tokens(before.text), b=tokens(after.text)
  if (!a.length || !b.length) return {status:'review',reason:'Missing price markers. Check the selector.'}
  if (JSON.stringify(a)===JSON.stringify(b)) return {status:'quiet'}
  return {status:'review-prices',before:a,after:b}
}
