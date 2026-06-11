import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
    FormBuilder,
    FormControl,
    FormGroup,
    ReactiveFormsModule,
    Validators,
} from '@angular/forms';
import { TelegramService } from '@core/services/telegram.service';
import { catchError, throwError } from 'rxjs';

interface ContactFormControls {
    name: FormControl<string>;
    contact: FormControl<string>;
    message: FormControl<string>;
}

export interface ContactSubmission {
    name: string;
    contact: string;
    message: string;
}

const CONTACT_PATTERN = /^(\+?\d[\d\s\-()]{6,}|[^\s@]+@[^\s@]+\.[^\s@]+)$/;

@Component({
    selector: 'app-contact-form',
    imports: [ReactiveFormsModule],
    templateUrl: './contact-form.html',
    styleUrl: './contact-form.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactForm {
    private readonly fb = inject(FormBuilder);
    private readonly telegramService = inject(TelegramService);
    private readonly destroy$ = inject(DestroyRef);

    readonly form: FormGroup<ContactFormControls> = this.fb.group<ContactFormControls>({
        name: this.fb.nonNullable.control('test', [Validators.required, Validators.minLength(2)]),
        contact: this.fb.nonNullable.control('123123123', [
            Validators.required,
            Validators.pattern(CONTACT_PATTERN),
        ]),
        message: this.fb.nonNullable.control('te4324234234fdsfsd', [
            Validators.required,
            Validators.minLength(10),
        ]),
    });

    readonly submitted = signal(false);
    readonly successMessage = signal<string | null>(null);

    controlInvalid(name: keyof ContactFormControls): boolean {
        const ctrl = this.form.controls[name];
        return ctrl.invalid && (ctrl.touched || this.submitted());
    }

    onSubmit(): void {
        this.submitted.set(true);
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            this.successMessage.set(null);
            return;
        }

        const raw = this.form.getRawValue();
        const name = raw.name.trim();
        const contact = raw.contact.trim();
        const message = raw.message.trim();
        let trimError = false;
        if (name.length < 2) {
            this.form.controls.name.setErrors({ minlength: true });
            trimError = true;
        }
        if (message.length < 10) {
            this.form.controls.message.setErrors({ minlength: true });
            trimError = true;
        }
        if (!contact) {
            this.form.controls.contact.setErrors({ required: true });
            trimError = true;
        }
        if (trimError) {
            this.successMessage.set(null);
            return;
        }
        const value: ContactSubmission = { name, contact, message };
        this.telegramService
            .postContactForm({
                name: value.name,
                phone: value.contact,
                message: value.message,
            })
            .pipe(
                takeUntilDestroyed(this.destroy$),
                catchError((error) => {
                    console.error('[TelegramService] callback error', error);
                    return throwError(() => error);
                }),
            )
            .subscribe({
                next: (res) => {
                    console.log(res);
                    this.successMessage.set(
                        `Дякуємо, ${name}! Ми зв'яжемося з вами найближчим часом.`,
                    );
                    this.resetForm();
                },
                error: (err) => {
                    console.error(err);
                },
            });
    }

    dismissSuccess(): void {
        this.successMessage.set(null);
    }

    private resetForm(): void {
        this.form.reset({ name: '', contact: '', message: '' });
        this.submitted.set(false);
    }
}
