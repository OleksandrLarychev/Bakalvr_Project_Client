import {
    ChangeDetectionStrategy,
    Component,
    EventEmitter,
    Input,
    Output,
    computed,
    signal,
} from '@angular/core';
import { Product } from '@core/models/product.model';
import { formatUah } from '@core/utils/format-uah';

@Component({
    selector: 'app-product-card',
    imports: [],
    templateUrl: './product-card.html',
    styleUrl: './product-card.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCard {
    private readonly productSignal = signal<Product | null>(null);

    @Input({ required: true })
    set product(value: Product) {
        this.productSignal.set(value);
    }
    get product(): Product {
        const v = this.productSignal();
        if (!v) {
            throw new Error('ProductCardComponent requires a [product] input.');
        }
        return v;
    }

    @Output() readonly addToCart = new EventEmitter<Product>();

    readonly imageUrl = computed(() => this.productSignal()?.image ?? null);
    readonly options = computed(() => this.productSignal()?.options ?? []);
    readonly priceLabel = computed(() => {
        const product = this.productSignal();
        return product ? formatUah(product.price) : '';
    });

    onAdd(): void {
        const product = this.productSignal();
        if (product) {
            this.addToCart.emit(product);
        }
    }
}
