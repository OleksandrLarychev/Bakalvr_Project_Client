import { ChangeDetectionStrategy, Component, input, InputSignal } from '@angular/core';

@Component({
    selector: 'app-map-placeholder',
    imports: [],
    templateUrl: './map-placeholder.html',
    styleUrl: './map-placeholder.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MapPlaceholder {
    address: InputSignal<string> = input.required();
    label: InputSignal<string> = input('Polygraphy Shop');
}
