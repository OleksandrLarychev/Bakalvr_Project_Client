import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ContactForm } from './components/contact-form/contact-form';
import { HowWeWork } from './components/how-we-work/how-we-work';
import { MapPlaceholder } from './components/map-placeholder/map-placeholder';

interface ContactDetail {
    readonly label: string;
    readonly value: string;
    readonly href?: string;
    readonly icon: string;
}

const SHOP_ADDRESS = 'м. Київ, вул. Хрещатик, 22';

@Component({
    selector: 'app-contacts',
    standalone: true,
    imports: [ContactForm, HowWeWork, MapPlaceholder],
    templateUrl: './contacts.html',
    styleUrl: './contacts.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contacts {
    readonly address = SHOP_ADDRESS;

    readonly details: readonly ContactDetail[] = [
        {
            label: 'Телефон',
            value: '+380 67 123 45 67',
            href: 'tel:+380671234567',
            icon: '📞',
        },
        {
            label: 'Email',
            value: 'hello@polygraphy.shop',
            href: 'mailto:hello@polygraphy.shop',
            icon: '✉️',
        },
        {
            label: 'Адреса',
            value: SHOP_ADDRESS,
            icon: '📍',
        },
        {
            label: 'Графік роботи',
            value: 'Пн–Пт: 09:00–19:00 · Сб: 10:00–16:00 · Нд: вихідний',
            icon: '🕒',
        },
    ];
}
