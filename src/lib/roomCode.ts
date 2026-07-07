/**
 * Converts a 3-word room code (e.g. "goal-match-cheer") into a
 * 32-byte Uint8Array suitable for use as a Hyperswarm topic.
 *
 * Uses the Web Crypto API (available in both browser and Pear/Node 15+).
 */
export async function roomCodeToTopic(code: string): Promise<Uint8Array> {
  const normalized = code.toLowerCase().trim();
  const encoded = new TextEncoder().encode(normalized);
  const hashBuffer = await crypto.subtle.digest('SHA-256', encoded);
  return new Uint8Array(hashBuffer);
}
