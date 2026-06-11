import {
    ChangeDetectionStrategy,
    Component,
    input,
    InputSignal,
    output,
    OutputEmitterRef,
} from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-empty-state',
    imports: [RouterLink],
    templateUrl: './empty-state.html',
    styleUrl: './empty-state.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmptyState {
    title: InputSignal<string> = input.required();
    subtitle: InputSignal<string> = input('');
    icon: InputSignal<string> = input('🗂️');
    ctaLabel: InputSignal<string | null | undefined> = input();
    ctaRouterLink: InputSignal<string | null | undefined> = input();

    ctaClick: OutputEmitterRef<void> = output<void>();

    onCtaClick(): void {
        this.ctaClick.emit();
    }
}
