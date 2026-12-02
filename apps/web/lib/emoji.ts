/** The longest icon the database accepts (collections.icon). */
const MAX_ICON_LENGTH = 16;

const EMOJI = /\p{Extended_Pictographic}|\p{Regional_Indicator}|^[0-9#*]\uFE0F?\u20E3/u;

/**
 * The first emoji in some text, as one whole symbol: flags, skin tones, families and keycaps
 * stay in one piece. Null when the text has none.
 */
export function firstEmoji(text: string): string | null {
  const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });
  for (const { segment } of segmenter.segment(text)) {
    if (EMOJI.test(segment) && segment.length <= MAX_ICON_LENGTH) return segment;
  }
  return null;
}
