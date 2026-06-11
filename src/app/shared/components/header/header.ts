import { ChangeDetectionStrategy, Component, HostListener, inject, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
// import { CartService } from '../../../core/services/cart.service';

interface NavLink {
    readonly path: string;
    readonly label: string;
    readonly exact?: boolean;
}

@Component({
    selector: 'app-header',
    standalone: true,
    imports: [NgClass, RouterLink, RouterLinkActive],
    templateUrl: './header.html',
    styleUrl: './header.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
    //   readonly cart = inject(CartService);

    readonly links: readonly NavLink[] = [
        { path: '/', label: 'Каталог', exact: true },
        { path: '/cart', label: 'Кошик' },
        // { path: '/admin', label: 'Кабінет' },
        { path: '/contacts', label: 'Контакти' },
    ];

    readonly scrolled = signal(false);
    readonly menuOpen = signal(false);

    @HostListener('window:scroll')
    onWindowScroll(): void {
        const y = typeof window === 'undefined' ? 0 : window.scrollY;
        this.scrolled.set(y > 4);
    }

    toggleMenu(): void {
        this.menuOpen.update((open) => !open);
    }

    closeMenu(): void {
        this.menuOpen.set(false);
    }
}
