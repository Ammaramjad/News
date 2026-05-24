const normalizeTitle = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length > 2)

export const titleSimilarity = (first: string, second: string): number => {
  const firstTokens = new Set(normalizeTitle(first))
  const secondTokens = new Set(normalizeTitle(second))

  if (!firstTokens.size || !secondTokens.size) {
    return 0
  }

  const intersection = [...firstTokens].filter((token) => secondTokens.has(token)).length
  const union = new Set([...firstTokens, ...secondTokens]).size

  return intersection / union
}

export const isLikelyDuplicateTitle = (first: string, second: string, threshold = 0.78) =>
  titleSimilarity(first, second) >= threshold
