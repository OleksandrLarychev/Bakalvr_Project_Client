import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface FooterLink {
    readonly path: string;
    readonly label: string;
}

interface FooterColumn {
    readonly title: string;
    readonly links: readonly FooterLink[];
}
@Component({
    selector: 'app-footer',
    standalone: true,
    imports: [RouterLink],
    templateUrl: './footer.html',
    styleUrl: './footer.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
    readonly year = new Date().getFullYear();

    readonly columns: readonly FooterColumn[] = [
        {
            title: 'Магазин',
            links: [
                { path: '/', label: 'Каталог' },
                { path: '/cart', label: 'Кошик' },
                { path: '/admin', label: 'Кабінет' },
            ],
        },
        {
            title: 'Компанія',
            links: [{ path: '/contacts', label: 'Контакти' }],
        },
    ];

    readonly contact = {
        phone: '+380 67 123 45 67',
        email: 'hello@polygraphy.shop',
        address: 'м. Київ, вул. Хрещатик, 22',
        hours: 'Пн–Пт: 09:00–19:00 · Сб: 10:00–16:00',
    };
}
