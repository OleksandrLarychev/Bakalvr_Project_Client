import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Step {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly icon: string;
}
@Component({
    selector: 'app-how-we-work',
    imports: [],
    templateUrl: './how-we-work.html',
    styleUrl: './how-we-work.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HowWeWork {
      readonly steps: readonly Step[] = [
    {
      number: '01',
      title: 'Заявка',
      description:
        'Залишаєте запит — телефоном, email або через форму. Узгоджуємо деталі та бюджет.',
      icon: '📝',
    },
    {
      number: '02',
      title: 'Макет',
      description:
        'Готуємо макет: ваш файл або дизайн «під ключ». Узгоджуємо до повної відповідності.',
      icon: '🎨',
    },
    {
      number: '03',
      title: 'Друк',
      description:
        'Друкуємо на професійному обладнанні з контролем якості на кожному етапі.',
      icon: '🖨️',
    },
    {
      number: '04',
      title: 'Доставка',
      description:
        'Відправляємо Новою Поштою або кур’єром по Києву. Самовивіз — безкоштовно.',
      icon: '🚚',
    },
  ];
}
