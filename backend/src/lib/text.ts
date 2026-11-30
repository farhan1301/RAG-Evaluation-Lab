/**
 * Truncates text to at most `maxLength` UTF-16 code units without splitting a
 * surrogate pair. A lone high surrogate at the cut point would serialize as an
 * unpaired `\uD8xx` JSON escape, which some provider APIs reject as invalid
 * JSON, so the cut moves back one code unit instead.
 */
export function truncateUtf16(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  let end = Math.max(0, Math.floor(maxLength));
  const last = text.charCodeAt(end - 1);
  if (end > 0 && last >= 0xd800 && last <= 0xdbff) end -= 1;
  return text.slice(0, end);
}
