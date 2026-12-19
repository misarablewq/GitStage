export function normalizeTitle(title) {
  const normalizedTitle = title.trim();
  if (!normalizedTitle) {
    throw new Error('Название этапа не может быть пустым');
  }
  return normalizedTitle;
}
