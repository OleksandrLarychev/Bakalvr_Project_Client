import { TestBed } from '@angular/core/testing';
import { Product } from '../models/product.model';
import { CartService } from './cart.service';

const STORAGE_KEY = 'polygraphy.cart';

const PRODUCT_A: Product = {
  id: 'p-a',
  title: 'Візитки A',
  category: 'Візитки',
  description: 'Опис A',
  price: 250,
  image: 'https://example.com/a.png',
  options: [],
  source: 'seed',
};

const PRODUCT_B: Product = {
  id: 'p-b',
  title: 'Флаєри B',
  category: 'Флаєри',
  description: 'Опис B',
  price: 100,
  options: [],
  source: 'seed',
};

function createService(): CartService {
  TestBed.resetTestingModule();
  TestBed.configureTestingModule({});
  return TestBed.inject(CartService);
}

describe('CartService', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('starts empty when no cart is persisted', () => {
    const service = createService();
    expect(service.items()).toEqual([]);
    expect(service.count()).toBe(0);
    expect(service.subtotal()).toBe(0);
    expect(service.isEmpty()).toBe(true);
  });

  it('adds a new product to the cart with quantity 1', () => {
    const service = createService();
    service.add(PRODUCT_A);
    expect(service.items().length).toBe(1);
    expect(service.items()[0]).toEqual({
      productId: PRODUCT_A.id,
      title: PRODUCT_A.title,
      price: PRODUCT_A.price,
      image: PRODUCT_A.image,
      quantity: 1,
    });
    expect(service.count()).toBe(1);
    expect(service.subtotal()).toBe(PRODUCT_A.price);
    expect(service.isEmpty()).toBe(false);
  });

  it('increments quantity when adding an existing product again', () => {
    const service = createService();
    service.add(PRODUCT_A);
    service.add(PRODUCT_A);
    expect(service.items().length).toBe(1);
    expect(service.items()[0].quantity).toBe(2);
    expect(service.count()).toBe(2);
    expect(service.subtotal()).toBe(PRODUCT_A.price * 2);
  });

  it('computes subtotal across multiple line items', () => {
    const service = createService();
    service.add(PRODUCT_A);
    service.add(PRODUCT_B);
    service.add(PRODUCT_B);
    expect(service.count()).toBe(3);
    expect(service.subtotal()).toBe(PRODUCT_A.price + PRODUCT_B.price * 2);
  });

  it('increments via increment()', () => {
    const service = createService();
    service.add(PRODUCT_A);
    service.increment(PRODUCT_A.id);
    expect(service.items()[0].quantity).toBe(2);
  });

  it('decrements and removes the line when quantity hits zero', () => {
    const service = createService();
    service.add(PRODUCT_A);
    service.add(PRODUCT_A);
    service.decrement(PRODUCT_A.id);
    expect(service.items()[0].quantity).toBe(1);
    service.decrement(PRODUCT_A.id);
    expect(service.items()).toEqual([]);
    expect(service.isEmpty()).toBe(true);
  });

  it('removes a product entirely via remove()', () => {
    const service = createService();
    service.add(PRODUCT_A);
    service.add(PRODUCT_B);
    service.remove(PRODUCT_A.id);
    expect(service.items().map((i) => i.productId)).toEqual([PRODUCT_B.id]);
  });

  it('clear() empties the cart', () => {
    const service = createService();
    service.add(PRODUCT_A);
    service.add(PRODUCT_B);
    service.clear();
    expect(service.items()).toEqual([]);
    expect(service.isEmpty()).toBe(true);
    expect(service.count()).toBe(0);
    expect(service.subtotal()).toBe(0);
  });

  it('persists to localStorage on mutation', () => {
    const service = createService();
    service.add(PRODUCT_A);
    service.add(PRODUCT_A);
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    expect(stored).toHaveLength(1);
    expect(stored[0].quantity).toBe(2);
  });

  it('round-trips the cart through localStorage on reconstruction', () => {
    const first = createService();
    first.add(PRODUCT_A);
    first.add(PRODUCT_B);
    first.add(PRODUCT_B);

    const rehydrated = createService();
    expect(rehydrated.items().length).toBe(2);
    expect(rehydrated.count()).toBe(3);
    expect(rehydrated.subtotal()).toBe(PRODUCT_A.price + PRODUCT_B.price * 2);
  });

  it('ignores invalid persisted entries', () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([
        { productId: 'x', title: 'X', price: 'oops', quantity: 1 },
        { productId: 'ok', title: 'OK', price: 10, quantity: 2 },
      ]),
    );
    const service = createService();
    expect(service.items()).toEqual([
      { productId: 'ok', title: 'OK', price: 10, image: undefined, quantity: 2 },
    ]);
  });

  it('decrement is a no-op for unknown products', () => {
    const service = createService();
    service.add(PRODUCT_A);
    service.decrement('nope');
    expect(service.items()[0].quantity).toBe(1);
  });

  it('remove is a no-op for unknown products', () => {
    const service = createService();
    service.add(PRODUCT_A);
    service.remove('nope');
    expect(service.items().length).toBe(1);
  });

  it('refuses to add a product with a non-finite price', () => {
    const service = createService();
    service.add({ ...PRODUCT_A, price: Number.POSITIVE_INFINITY });
    service.add({ ...PRODUCT_A, price: Number.NaN });
    service.add({ ...PRODUCT_A, price: -1 });
    expect(service.items()).toEqual([]);
    expect(service.subtotal()).toBe(0);
  });

  it('drops persisted entries with non-finite quantity', () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([
        { productId: 'inf', title: 'Inf', price: 10, quantity: Number.POSITIVE_INFINITY },
        { productId: 'ok', title: 'OK', price: 10, quantity: 2 },
      ]),
    );
    const service = createService();
    expect(service.items()).toEqual([
      { productId: 'ok', title: 'OK', price: 10, image: undefined, quantity: 2 },
    ]);
    expect(Number.isFinite(service.subtotal())).toBe(true);
  });

  it('drops persisted entries with non-integer quantity', () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([
        { productId: 'frac', title: 'Fractional', price: 10, quantity: 2.5 },
        { productId: 'ok', title: 'OK', price: 10, quantity: 2 },
      ]),
    );
    const service = createService();
    expect(service.items().map((i) => i.productId)).toEqual(['ok']);
    expect(service.count()).toBe(2);
  });

  it('refuses to add a product with a non-integer quantity', () => {
    const service = createService();
    service.add(PRODUCT_A, 1.5);
    expect(service.items()).toEqual([]);
  });
});
