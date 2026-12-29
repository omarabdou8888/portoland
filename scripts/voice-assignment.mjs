const containsAny = (text, needles) =>
  needles.some((needle) => {
    const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(^|[^\\p{L}])${escaped}([^\\p{L}]|$)`, "iu").test(text);
  });

/**
 * Picks a voice for a phrase. Explicit overrides win, then a mentioned name,
 * then the default voice. The structure is ready for a second voice later.
 */
export function assignVoice(text, config) {
  const voiceNames = Object.keys(config.voices);
  if (voiceNames.length === 1) return config.default;

  if (containsAny(text, config.femalePhrases || [])) return "female";
  if (containsAny(text, config.malePhrases || [])) return "male";

  const hasFemaleName = containsAny(text, config.femaleNames || []);
  const hasMaleName = containsAny(text, config.maleNames || []);
  if (hasFemaleName && !hasMaleName) return "female";
  if (hasMaleName && !hasFemaleName) return "male";

  return config.default;
}
