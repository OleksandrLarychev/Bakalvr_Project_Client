import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Feature {
    readonly icon: string;
    readonly title: string;
    readonly text: string;
    readonly accent: 'blue' | 'violet' | 'orange' | 'pink' | 'cyan';
}

@Component({
    selector: 'app-features',
    imports: [],
    templateUrl: './features.html',
    styleUrl: './features.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Features {
    readonly features: readonly Feature[] = [
        {
            icon: '⚡',
            title: 'Швидке виготовлення',
            text: 'Стандартні позиції за 24 години. Терміновий друк — за 4–6 годин.',
            accent: 'orange',
        },
        {
            icon: '🎨',
            title: 'Індивідуальний дизайн',
            text: 'Розробимо макет з нуля або адаптуємо ваш під технічні вимоги друку.',
            accent: 'violet',
        },
        {
            icon: '🚚',
            title: 'Доставка',
            text: 'Кур’єром у Києві день-у-день, Новою Поштою — по всій Україні.',
            accent: 'blue',
        },
        {
            icon: '🛟',
            title: 'Допомога з макетом',
            text: 'Безкоштовно перевіряємо файли на коректність кольорів, шрифтів і виліту.',
            accent: 'pink',
        },
    ];
}
