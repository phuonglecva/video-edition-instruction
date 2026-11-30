/** Build stable caption phrases from aligned output-time words. Times are milliseconds. */
export function groupWords(words, {maxWords = 5, maxGapMs = 300, maxDurationMs = 2400} = {}) {
  const groups = [];
  let current = [];
  for (const word of words) {
    if (!word || typeof word.text !== 'string' || !Number.isFinite(word.start_ms) ||
        !Number.isFinite(word.end_ms) || word.end_ms <= word.start_ms) {
      throw new Error('Every caption word needs text and valid start_ms/end_ms');
    }
    const previous = current[current.length - 1];
    if (previous && word.start_ms < previous.end_ms) {
      throw new Error('Caption words must be ordered and must not overlap');
    }
    if (previous && (current.length >= maxWords || word.start_ms - previous.end_ms > maxGapMs ||
        word.end_ms - current[0].start_ms > maxDurationMs || /[.!?…]$/.test(previous.text))) {
      groups.push(current);
      current = [];
    }
    current.push(word);
  }
  if (current.length) groups.push(current);
  return groups;
}

/** Linearly interpolate editor-supplied positions, holding first/last keyframes. */
export function pointAtFrame(keyframes, frame) {
  if (!Array.isArray(keyframes) || keyframes.length === 0) return null;
  for (let i = 0; i < keyframes.length; i++) {
    const point = keyframes[i];
    if (!Number.isFinite(point.frame) || !Number.isFinite(point.x) || !Number.isFinite(point.y) ||
        (i > 0 && point.frame <= keyframes[i - 1].frame)) {
      throw new Error('Keyframes require finite frame/x/y and strictly increasing frames');
    }
  }
  if (frame <= keyframes[0].frame) return keyframes[0];
  const last = keyframes[keyframes.length - 1];
  if (frame >= last.frame) return last;
  const nextIndex = keyframes.findIndex(point => point.frame >= frame);
  const first = keyframes[nextIndex - 1];
  const next = keyframes[nextIndex];
  const progress = (frame - first.frame) / (next.frame - first.frame);
  return {frame, x: first.x + (next.x - first.x) * progress, y: first.y + (next.y - first.y) * progress};
}
