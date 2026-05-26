export const toConfidenceLabel = (score) => {
  if (score >= 90) return 'Cao'
  if (score >= 80) return 'Tốt'
  return 'Cần kiểm tra'
}
