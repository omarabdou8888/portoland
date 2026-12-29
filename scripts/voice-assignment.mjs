const containsAny = (text, needles) =>
  needles.some((needle) => {
    const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(^|[^\\p{L}])${escaped}([^\\p{L}]|$)`, "iu").test(text);
  });

/**
 * Picks a voice for a phrase. Explicit overrides win, then a mentioned name,
 * then the default voice. `femaleVoice` / `maleVoice` map the two voice roles
 * to entries in the `voices` table (for example Francisca and Antônio).
 */
export function assignVoice(text, config) {
  const voiceNames = Object.keys(config.voices);
  if (voiceNames.length === 1) return config.default;

  const femaleVoice = config.femaleVoice ?? "female";
  const maleVoice = config.maleVoice ?? "male";

  if (containsAny(text, config.femalePhrases || [])) return femaleVoice;
  if (containsAny(text, config.malePhrases || [])) return maleVoice;

  const hasFemaleName = containsAny(text, config.femaleNames || []);
  const hasMaleName = containsAny(text, config.maleNames || []);
  if (hasFemaleName && !hasMaleName) return femaleVoice;
  if (hasMaleName && !hasFemaleName) return maleVoice;

  return config.default;
}
