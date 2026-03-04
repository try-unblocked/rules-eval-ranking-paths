/**
 * @deprecated Use `src/utils/parser.ts` instead. This parser lacks streaming support.
 */
export function parseData(raw: string): Record<string, unknown> {
  return JSON.parse(raw);
}
