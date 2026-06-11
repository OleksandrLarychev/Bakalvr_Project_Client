import { ChangeDetectionStrategy, Component, EventEmitter, input, Input, InputSignal, output, Output, OutputEmitterRef } from '@angular/core';
import { Category } from '@core/models/category.model';

export type CategorySelection = Category | 'all';

@Component({
    selector: 'app-category-filter',
    imports: [],
    templateUrl: './category-filter.html',
    styleUrl: './category-filter.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CategoryFilter {

    readonly categories = input.required<readonly Category[]>();
    selected: InputSignal<CategorySelection> = input.required();

    selectedChange: OutputEmitterRef<CategorySelection> = output<CategorySelection>();

    select(value: CategorySelection): void {
        if (value !== this.selected()) {
            this.selectedChange.emit(value);
        }
    }
}
