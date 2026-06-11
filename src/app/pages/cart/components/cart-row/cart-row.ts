import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  computed,
  signal,
} from '@angular/core';
import { CartItem } from '@core/models/cart-item.model';
import { formatUah } from '@core/utils/format-uah';
// import { CartItem } from '../../../core/models/cart-item.model';
// import { formatUah } from '../../../core/utils/format-uah';

@Component({
    selector: 'app-cart-row',
    imports: [],
    templateUrl: './cart-row.html',
    styleUrl: './cart-row.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartRow {
    private readonly itemSignal = signal<CartItem | null>(null);

    @Input({ required: true })
    set item(value: CartItem) {
        this.itemSignal.set(value);
    }
    get item(): CartItem {
        const v = this.itemSignal();
        if (!v) {
            throw new Error('CartRowComponent requires an [item] input.');
        }
        return v;
    }

    @Output() readonly increment = new EventEmitter<string>();
    @Output() readonly decrement = new EventEmitter<string>();
    @Output() readonly remove = new EventEmitter<string>();

    readonly initialMark = computed(() => this.itemSignal()?.title.charAt(0) ?? '');

    readonly unitPriceLabel = computed(() => formatUah(this.itemSignal()?.price ?? 0));
    readonly lineTotalLabel = computed(() => {
        const item = this.itemSignal();
        return item ? formatUah(item.price * item.quantity) : '';
    });

    onIncrement(): void {
        const item = this.itemSignal();
        if (item) {
            this.increment.emit(item.productId);
        }
    }

    onDecrement(): void {
        const item = this.itemSignal();
        if (item) {
            this.decrement.emit(item.productId);
        }
    }

    onRemove(): void {
        const item = this.itemSignal();
        if (item) {
            this.remove.emit(item.productId);
        }
    }
}
