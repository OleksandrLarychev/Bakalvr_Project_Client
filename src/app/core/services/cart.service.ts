import { Injectable, Signal, computed, signal } from '@angular/core';
import { CartItem } from '../models/cart-item.model';
import { Product } from '../models/product.model';

const CART_STORAGE_KEY = 'polygraphy.cart';

@Injectable({ providedIn: 'root' })
export class CartService {
    private readonly itemsSignal = signal<CartItem[]>(this.loadItems());

    readonly items: Signal<readonly CartItem[]> = this.itemsSignal.asReadonly();

    readonly count: Signal<number> = computed(() =>
        this.itemsSignal().reduce((total, item) => total + item.quantity, 0),
    );

    readonly subtotal: Signal<number> = computed(() =>
        this.itemsSignal().reduce((total, item) => total + item.price * item.quantity, 0),
    );

    readonly isEmpty: Signal<boolean> = computed(() => this.itemsSignal().length === 0);

    add(product: Product, quantity = 1): void {
        if (!Number.isInteger(quantity) || quantity <= 0) {
            return;
        }
        if (!Number.isFinite(product.price) || product.price < 0) {
            return;
        }
        this.itemsSignal.update((items) => {
            const existing = items.find((item) => item.productId === product.id);
            if (existing) {
                return items.map((item) =>
                    item.productId === product.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item,
                );
            }
            const newItem: CartItem = {
                productId: product.id,
                title: product.title,
                price: product.price,
                image: product.image,
                quantity,
            };
            return [...items, newItem];
        });
        this.persist();
    }

    remove(productId: string): void {
        const before = this.itemsSignal().length;
        this.itemsSignal.update((items) => items.filter((item) => item.productId !== productId));
        if (this.itemsSignal().length !== before) {
            this.persist();
        }
    }

    increment(productId: string): void {
        let changed = false;
        this.itemsSignal.update((items) =>
            items.map((item) => {
                if (item.productId !== productId) {
                    return item;
                }
                changed = true;
                return { ...item, quantity: item.quantity + 1 };
            }),
        );
        if (changed) {
            this.persist();
        }
    }

    decrement(productId: string): void {
        let changed = false;
        this.itemsSignal.update((items) => {
            const next: CartItem[] = [];
            for (const item of items) {
                if (item.productId !== productId) {
                    next.push(item);
                    continue;
                }
                changed = true;
                const nextQuantity = item.quantity - 1;
                if (nextQuantity > 0) {
                    next.push({ ...item, quantity: nextQuantity });
                }
            }
            return next;
        });
        if (changed) {
            this.persist();
        }
    }

    clear(): void {
        if (this.itemsSignal().length === 0) {
            return;
        }
        this.itemsSignal.set([]);
        this.persist();
    }

    loadItems(): CartItem[] {
        const stored = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) ?? '[]');
        
        if (!Array.isArray(stored)) {
            return [];
        }

        return stored
            .filter(
                (item): item is CartItem =>
                    !!item &&
                    typeof item.productId === 'string' &&
                    typeof item.title === 'string' &&
                    typeof item.price === 'number' &&
                    Number.isFinite(item.price) &&
                    typeof item.quantity === 'number' &&
                    Number.isInteger(item.quantity) &&
                    item.quantity > 0,
            )
            .map((item) => ({
                productId: item.productId,
                title: item.title,
                price: item.price,
                image: typeof item.image === 'string' ? item.image : undefined,
                quantity: item.quantity,
            }));
    }

    private persist(): void {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.itemsSignal() ?? []));
    }
}
