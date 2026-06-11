import {
    ChangeDetectionStrategy,
    Component,
    DestroyRef,
    OnDestroy,
    OnInit,
    Signal,
    computed,
    inject,
    signal,
} from '@angular/core';
import { CartService } from '../../core/services/cart.service';
import { ProductService } from '../../core/services/product.service';
import { Category } from '../../core/models/category.model';
import { Product } from '../../core/models/product.model';
// import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
// import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { Hero } from './components/hero/hero';
import { Features } from './components/features/features';
import { CategoryFilter, CategorySelection } from './components/category-filter/category-filter';
import { ProductCard } from '@shared/components/product-card/product-card';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { catchError, of } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

const TOAST_DURATION_MS = 2500;

@Component({
    selector: 'app-catalog',
    imports: [ProductCard, EmptyState, Hero, Features, CategoryFilter],
    templateUrl: './catalog.html',
    styleUrl: './catalog.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Catalog implements OnInit, OnDestroy {
    private readonly products = inject(ProductService);
    private readonly productService = inject(ProductService);
    private readonly cart = inject(CartService);
    private destroy$ = inject(DestroyRef);

    readonly query = signal('');
    readonly selectedCategory = signal<CategorySelection>('all');

    readonly categories: readonly Category[] = this.products.categories;

    readonly filteredProducts: Signal<readonly Product[]> = computed(() =>
        this.products.search(this.query(), this.selectedCategory()),
    );

    readonly totalCount: Signal<number> = computed(() => this.products.products().length);
    readonly hasResults: Signal<boolean> = computed(() => this.filteredProducts().length > 0);

    readonly toastMessage = signal<string | null>(null);

    private toastTimer: ReturnType<typeof setTimeout> | null = null;

    ngOnInit(): void {
        this.productService
            .get()
            .pipe(
                takeUntilDestroyed(this.destroy$),
                catchError((error) => {
                    console.error('Error loading products:', error);
                    return of([]);
                }),
            )
            .subscribe();
    }

    onQueryInput(value: string): void {
        this.query.set(value);
    }

    onCategoryChange(value: CategorySelection): void {
        this.selectedCategory.set(value);
    }

    onAddToCart(product: Product): void {
        this.cart.add(product);
        this.showToast(`«${product.title}» додано в кошик`);
    }

    resetFilters(): void {
        this.query.set('');
        this.selectedCategory.set('all');
    }

    ngOnDestroy(): void {
        if (this.toastTimer !== null) {
            clearTimeout(this.toastTimer);
            this.toastTimer = null;
        }
    }

    private showToast(message: string): void {
        this.toastMessage.set(message);
        if (this.toastTimer !== null) {
            clearTimeout(this.toastTimer);
        }
        this.toastTimer = setTimeout(() => {
            this.toastMessage.set(null);
            this.toastTimer = null;
        }, TOAST_DURATION_MS);
    }
}
