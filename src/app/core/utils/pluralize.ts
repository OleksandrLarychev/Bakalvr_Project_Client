const UK_PLURAL_RULES = new Intl.PluralRules('uk-UA');

export interface UkPluralForms {
  readonly one: string;
  readonly few: string;
  readonly many: string;
}

export function pluralizeUk(count: number, forms: UkPluralForms): string {
  switch (UK_PLURAL_RULES.select(count)) {
    case 'one':
      return forms.one;
    case 'few':
      return forms.few;
    default:
      return forms.many;
  }
}
