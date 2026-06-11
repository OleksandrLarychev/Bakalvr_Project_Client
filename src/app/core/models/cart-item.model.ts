export interface CartItem {
  readonly productId: string;
  readonly title: string;
  readonly price: number;
  readonly image?: string;
  readonly quantity: number;
}
