import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import {
    ContactFormPayload,
    ContactFormResponse,
    PurchasePayload,
    PurchaseResponse,
} from '@core/models/telegram.model';
import { environment } from '@environments/environment';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class TelegramService {
    private readonly http = inject(HttpClient);

    postContactForm(data: ContactFormPayload): Observable<ContactFormResponse> {
        return this.http.post<ContactFormResponse>(`${environment.apiUrl}/telegram/callback`, data);
    }

    postPurchase(data: PurchasePayload): Observable<PurchaseResponse> {
        return this.http.post<PurchaseResponse>(`${environment.apiUrl}/telegram/purchase`, data);
    }
}
