import {
    ChangeDetectionStrategy,
    Component,
    DestroyRef,
    Signal,
    computed,
    inject,
    signal,
} from '@angular/core';
import {
    FormBuilder,
    FormControl,
    FormGroup,
    ReactiveFormsModule,
    Validators,
} from '@angular/forms';
import { CartService } from '../../core/services/cart.service';
import { CartItem } from '../../core/models/cart-item.model';
import { formatUah } from '../../core/utils/format-uah';
import { pluralizeUk } from '../../core/utils/pluralize';
import { CartRow } from './components/cart-row/cart-row';
import { CheckoutModal } from './components/checkout-modal/checkout-modal';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { TelegramService } from '@core/services/telegram.service';
import { catchError, pipe, throwError } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
    selector: 'app-cart',
    imports: [ReactiveFormsModule, EmptyState, CartRow, CheckoutModal],
    standalone: true,
    templateUrl: './cart.html',
    styleUrl: './cart.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Cart {
    private readonly cart = inject(CartService);
    private readonly telegramService = inject(TelegramService);
    private readonly fb = inject(FormBuilder);
    private readonly destroy$ = inject(DestroyRef);

    readonly items: Signal<readonly CartItem[]> = this.cart.items;
    readonly count = this.cart.count;
    readonly subtotal = this.cart.subtotal;
    readonly isEmpty = this.cart.isEmpty;

    readonly subtotalLabel: Signal<string> = computed(() => formatUah(this.subtotal()));

    readonly itemNoun: Signal<string> = computed(() =>
        pluralizeUk(this.count(), { one: 'товар', few: 'товари', many: 'товарів' }),
    );

    readonly checkoutOpen = signal(false);
    readonly orderId = signal('');
    readonly submitted = signal(false);
    readonly isSubmitting = signal(false);

    readonly checkoutForm: FormGroup<{
        name: FormControl<string>;
        phone: FormControl<string>;
    }> = this.fb.group({
        name: this.fb.nonNullable.control('', [Validators.required, Validators.minLength(2)]),
        phone: this.fb.nonNullable.control('', [Validators.required, Validators.minLength(7)]),
    });

    constructor() {
        this.cart.loadItems();
    }

    onIncrement(productId: string): void {
        this.cart.increment(productId);
    }

    onDecrement(productId: string): void {
        this.cart.decrement(productId);
    }

    onRemove(productId: string): void {
        this.cart.remove(productId);
    }

    onCheckout(): void {
        if (this.isEmpty()) {
            return;
        }
        this.submitted.set(true);

        if (this.checkoutForm.invalid) {
            this.checkoutForm.markAllAsTouched();
            return;
        }

        this.orderId.set(this.generateOrderId());
        this.isSubmitting.set(true);
        const contact = this.checkoutForm.getRawValue();

        this.telegramService
            .postPurchase({
                name: contact.name.trim(),
                phone: contact.phone.trim(),
                items: this.items().map((item) => ({
                    title: item.title,
                    quantity: item.quantity,
                    price: item.price,
                })),
                id: this.orderId(),
                total: this.subtotal(),
            })
            .pipe(
                takeUntilDestroyed(this.destroy$),
                catchError((error) => {
                    console.error('[TelegramService] callback error', error);
                    return throwError(() => error);
                }),
            )
            .subscribe({
                next: () => {
                    this.checkoutOpen.set(true);
                },
                error: (error) => {
                    console.error('[Cart] purchase submit error', error);
                    this.isSubmitting.set(false);
                },
                complete: () => {
                    this.isSubmitting.set(false);
                },
            });
    }

    onCheckoutConfirm(): void {
        this.cart.clear();
        this.checkoutForm.reset({ name: '', phone: '' });
        this.submitted.set(false);
        this.checkoutOpen.set(false);
    }

    onCheckoutDismiss(): void {
        this.checkoutOpen.set(false);
    }

    private generateOrderId(): string {
        const random = Math.floor(Math.random() * 9000) + 1000;
        return `PS-${Date.now().toString(36).toUpperCase()}-${random}`;
    }
}
