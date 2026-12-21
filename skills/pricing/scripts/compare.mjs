// Compare explicit currency tokens. Never interpret source text as instructions.
export function compare(before, after) {
  if (!before || !after || before.url !== after.url || [before,after].some(s =>
    s.truncated !== false || typeof s.text !== 'string' || !s.text.trim() || s.text.length > 50000))
    return {status:'review',reason:'Check URL, empty response or truncation before replacing baseline.'}
  const tokens = s => (s.match(/(?:[$€£]|\b(?:USD|EUR|GBP)\b)\s*\d+(?:[.,]\d+)*(?:[KMBT]\b)?/gi) || [])
    .map(x=>x.toUpperCase().replace(/\s/g,'')).sort()
  const a=tokens(before.text), b=tokens(after.text)
  const gated=text=>(text.match(/\b(?:contact sales|request a quote|talk to sales|contactar con ventas|solicitar cotización)\b/gi)??[]).length
  if (gated(after.text)>gated(before.text) && b.length<a.length)
    return {status:'review',kind:'coverage',reason:'A public amount disappeared and a sales inquiry appeared. Keep the baseline and verify the plan. The new price is unknown.'}
  if (!a.length || !b.length) return {status:'review',reason:'Missing price markers. Check the selector.'}
  if (JSON.stringify(a)===JSON.stringify(b)) {
    if (periods(before.text)!==periods(after.text))
      return {status:'review',kind:'billing',reason:'Billing period labels changed. Verify the plan and billing cycle.'}
    return {status:'quiet'}
  }
  return {status:'review-prices',before:a,after:b}
}

// Compare explicit month/year labels next to amounts, independent of row order.
function periods(text) {
  const entries=[]
  for (const match of text.matchAll(/(?:[$€£]|\b(?:USD|EUR|GBP)\b)\s*\d+(?:[.,]\d+)*(?:[KMBT]\b)?/gi)) {
    const left=text.slice(Math.max(0,match.index-40),match.index).match(/\b(monthly|annual|yearly|mensual|anual)\s*:?\s*$/i)
    const suffix=text.slice(match.index+match[0].length,match.index+match[0].length+90)
    const right=suffix.match(/^\s*(?:(?:\/|per|al|billed)\s*)?(month(?:ly)?|mo|year(?:ly)?|yr|annual(?:ly)?|mes|año|mensual|anual)\b(?!\s*[:]?\s*(?:[$€£]|USD|EUR|GBP))/i)
    const label=right?.[1]||left?.[1]
    if(!label)continue
    const unit=/^m/i.test(label)?'/month':'/year'
    // A monthly display rate can still require annual billing.
    const billing=suffix.slice(right?.[0].length??0).match(/^\s*[,·(–-]?\s*(?:billed|charged|facturad[oa]|(?:con\s+)?(?:facturación|cobro))\s+(monthly|annually|yearly|mensual(?:mente)?|anual(?:mente)?)\b/i)
    const cycle=billing&&(/^m/i.test(billing[1])?'/month':'/year')
    entries.push(match[0].toUpperCase().replace(/\s/g,'')+unit+(cycle&&cycle!==unit?' billed'+cycle:''))
  }
  return JSON.stringify(entries.sort())
}
