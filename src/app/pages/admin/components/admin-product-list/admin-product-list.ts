import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
    selector: 'app-admin-product-list',
    imports: [],
    templateUrl: './admin-product-list.html',
    styleUrl: './admin-product-list.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminProductList {}
