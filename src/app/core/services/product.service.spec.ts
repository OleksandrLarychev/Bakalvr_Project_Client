// import { provideHttpClient } from '@angular/common/http';
// import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
// import { TestBed } from '@angular/core/testing';
// import { environment } from '@environments/environment';
// import { CATEGORIES } from '../models/category.model';
// import { NewProductInput, Product } from '../models/product.model';
// import { ProductService } from './product.service';

// const API_URL = `${environment.apiUrl}/products`;
// const CATEGORY = CATEGORIES[0];
// const TOKEN = 'test-token';

// const PRODUCT: Product = {
//   id: 'menu-a4',
//   title: 'Menu A4',
//   category: CATEGORY,
//   description: 'Menus for cafes and restaurants.',
//   price: 620,
//   image: 'https://example.com/image.jpg',
//   options: ['A4', 'lamination'],
//   source: 'api',
// };

// describe('ProductService', () => {
//   let service: ProductService;
//   let http: HttpTestingController;

//   beforeEach(() => {
//     localStorage.clear();
//     TestBed.configureTestingModule({
//       providers: [provideHttpClient(), provideHttpClientTesting()],
//     });

//     service = TestBed.inject(ProductService);
//     http = TestBed.inject(HttpTestingController);
//   });

//   afterEach(() => {
//     http.verify();
//     localStorage.clear();
//   });

//   it('loads products from GET /products on construction', () => {
//     expectProductsRequest([PRODUCT]);

//     expect(service.products()).toEqual([PRODUCT]);
//   });

//   it('requests a product by id without a token', () => {
//     expectProductsRequest([]);

//     let result: Product | undefined;
//     // service.fetchById(PRODUCT.id).subscribe((product) => {
//       result = product;
//     });

//     const request = http.expectOne(`${API_URL}/${PRODUCT.id}`);
//     expect(request.request.method).toBe('GET');
//     expect(request.request.headers.has('Authorization')).toBe(false);
//     request.flush(PRODUCT);

//     expect(result).toEqual(PRODUCT);
//   });

//   it('creates a product with a bearer token and updates the signal', () => {
//     expectProductsRequest([]);
//     const input: NewProductInput = {
//       id: PRODUCT.id,
//       title: ` ${PRODUCT.title} `,
//       category: PRODUCT.category,
//       description: PRODUCT.description,
//       price: PRODUCT.price,
//       image: PRODUCT.image,
//       options: ['A4', ' lamination ', 'A4'],
//     };

//     // let created: Product | undefined;
//     // service.addProduct(input, TOKEN).subscribe((product) => {
//     //   created = product;
//     // });

//     // const request = http.expectOne(API_URL);
//     expect(request.request.method).toBe('POST');
//     expect(request.request.headers.get('Authorization')).toBe(`Bearer ${TOKEN}`);
//     expect(request.request.body).toEqual({
//       ...input,
//       title: PRODUCT.title,
//       options: ['A4', 'lamination'],
//     });
//     request.flush(PRODUCT);

//     expect(created).toEqual(PRODUCT);
//     expect(service.products()).toEqual([PRODUCT]);
//   });

//   it('patches a product with a bearer token and replaces it in the signal', () => {
//     expectProductsRequest([PRODUCT]);
//     const updated = { ...PRODUCT, price: 700, options: ['A4', 'gloss'] };

//     // service.updateProduct(PRODUCT.id, { price: 700, options: ['A4', ' gloss '] }, TOKEN).subscribe();

//     const request = http.expectOne(`${API_URL}/${PRODUCT.id}`);
//     expect(request.request.method).toBe('PATCH');
//     expect(request.request.headers.get('Authorization')).toBe(`Bearer ${TOKEN}`);
//     expect(request.request.body).toEqual({ price: 700, options: ['A4', 'gloss'] });
//     request.flush(updated);

//     expect(service.products()).toEqual([updated]);
//   });

//   it('deletes a product with a bearer token and removes it from the signal', () => {
//     expectProductsRequest([PRODUCT]);

//     service.removeProduct(PRODUCT.id, TOKEN).subscribe();

//     const request = http.expectOne(`${API_URL}/${PRODUCT.id}`);
//     expect(request.request.method).toBe('DELETE');
//     expect(request.request.headers.get('Authorization')).toBe(`Bearer ${TOKEN}`);
//     request.flush(null);

//     expect(service.products()).toEqual([]);
//   });

//   it('searches loaded products by query and category', () => {
//     expectProductsRequest([PRODUCT]);

//     expect(service.search('cafes', CATEGORY)).toEqual([PRODUCT]);
//     expect(service.search('missing', CATEGORY)).toEqual([]);
//   });

//   function expectProductsRequest(products: readonly Product[]): void {
//     const request = http.expectOne(API_URL);
//     expect(request.request.method).toBe('GET');
//     expect(request.request.headers.has('Authorization')).toBe(false);
//     request.flush(products);
//   }
// });
