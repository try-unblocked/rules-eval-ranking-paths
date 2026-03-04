/**
 * Modern streaming parser
 * @param raw - Raw string data to parse
 * @returns Parsed object
 */
export function parseData(raw: string): Record<string, unknown> {
  return JSON.parse(raw);
}
