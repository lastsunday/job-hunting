export function formatExperience(value: number | string | null | undefined) {
  if (value == null || String(value).trim() === '') return null;
  const years = Number(value);
  if (years === 0) return '不限经验';
  return Number.isFinite(years) && years > 0 ? `${years} 年以上经验` : null;
}
