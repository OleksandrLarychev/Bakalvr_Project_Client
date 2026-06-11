export interface ContactFormPayload {
    name: string;
    phone: string;
    message: string;
}

export interface ContactFormResponse {
    ok: boolean;
}

export interface PurchasePayload {
    items: PurchaseItem[];
    id: string;
    total: number;
    name?: string;
    phone?: string;
}
export interface PurchaseResponse {
    ok: boolean;
}

interface PurchaseItem {
    title?: string;
    id?: string;
    quantity?: number;
    price?: number;
}