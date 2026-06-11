export const CATEGORIES = [
  'Візитки',
  'Флаєри',
  'Буклети',
  'Банери',
  'Наклейки',
  'Календарі',
  'Меню',
  'Каталоги',
  'Упаковка',
] as const;

export type Category = (typeof CATEGORIES)[number];

export function isCategory(value: unknown): value is Category {
  return typeof value === 'string' && (CATEGORIES as readonly string[]).includes(value);
}
