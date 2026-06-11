import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  HostListener,
  Input,
  Output,
} from '@angular/core';

@Component({
    selector: 'app-checkout-modal',
    imports: [],
    templateUrl: './checkout-modal.html',
    styleUrl: './checkout-modal.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CheckoutModal {
    @Input({ required: true }) orderId = '';
    @Output() readonly confirm = new EventEmitter<void>();
    @Output() readonly dismiss = new EventEmitter<void>();

    @HostListener('document:keydown.escape')
    onEscape(): void {
        this.dismiss.emit();
    }

    onConfirm(): void {
        this.confirm.emit();
    }

    onBackdropClick(): void {
        this.dismiss.emit();
    }

    onDialogClick(event: MouseEvent): void {
        event.stopPropagation();
    }
}
