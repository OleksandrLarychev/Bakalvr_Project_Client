import { Category } from './category.model';

export interface Product {
  readonly id: string;
  readonly title: string;
  readonly category: Category;
  readonly description: string;
  readonly price: number;
  readonly image?: string;
  readonly options: readonly string[];
  readonly source?: 'seed' | 'user' | 'api';
}

export interface NewProductInput {
  readonly id?: string;
  readonly title: string;
  readonly category: Category;
  readonly description: string;
  readonly price: number;
  readonly image?: string;
  readonly options?: readonly string[];
}

export type UpdateProductInput = Partial<NewProductInput>;
