// Rough reading time in minutes from raw markdown body (~225 wpm).
export const readingTime = (body) => {
  const words = (body || "").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 225));
};
