import { HttpClient } from '@angular/common/http';
import { Injectable, Signal, computed, inject, signal } from '@angular/core';
import { Observable,  tap } from 'rxjs';
import { environment } from '@environments/environment';
import { CATEGORIES, Category } from '../models/category.model';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
    private readonly http = inject(HttpClient);
    private readonly productsSignal = signal<Product[]>([]);

    readonly products: Signal<Product[]> = this.productsSignal.asReadonly();
    readonly categories: readonly Category[] = CATEGORIES;

    get(): Observable<Product[]> {
        return this.http
            .get<Product[]>(`${environment.apiUrl}/products`)
            .pipe(tap((res) => this.productsSignal.set(res)));
    }

    search(query: string, category: Category | 'all' = 'all'): Product[] {
        const normalized = query.trim().toLocaleLowerCase('uk-UA');
        return this.products().filter((product) => {
            if (category !== 'all' && product.category !== category) {
                return false;
            }
            if (!normalized) {
                return true;
            }
            const haystack = `${product.title} ${product.description}`.toLocaleLowerCase('uk-UA');
            return haystack.includes(normalized);
        });
    }

    filtered(query: Signal<string>, category: Signal<Category | 'all'>): Signal<Product[]> {
        return computed(() => this.search(query(), category()));
    }
}
