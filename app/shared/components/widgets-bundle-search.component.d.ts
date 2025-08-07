import { ElementRef } from '@angular/core';
import { ControlValueAccessor } from '@angular/forms';
export declare class WidgetsBundleSearchComponent implements ControlValueAccessor {
    searchText: string;
    focus: boolean;
    placeholder: string;
    searchInput: ElementRef<HTMLInputElement>;
    private propagateChange;
    constructor();
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    writeValue(value: string | null): void;
    updateSearchText(): void;
    private updateView;
    clear($event: Event): void;
    toggleFocus(): void;
}
