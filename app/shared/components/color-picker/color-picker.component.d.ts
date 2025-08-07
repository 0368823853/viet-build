import { OnDestroy } from '@angular/core';
import { Color, ColorPickerControl } from '@iplab/ngx-color-picker';
import { ControlValueAccessor, UntypedFormControl } from '@angular/forms';
export declare enum ColorType {
    hex = "hex",
    hexa = "hexa",
    rgba = "rgba",
    rgb = "rgb",
    hsla = "hsla",
    hsl = "hsl",
    cmyk = "cmyk"
}
export declare class ColorPickerComponent implements ControlValueAccessor, OnDestroy {
    presentations: ColorType[];
    control: ColorPickerControl;
    presentationControl: UntypedFormControl;
    colorPresets: Color[];
    private modelValue;
    private subscriptions;
    private propagateChange;
    private setValue;
    constructor();
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    writeValue(value: string): void;
    private isValidColorValue;
    private updateModel;
    ngOnDestroy(): void;
    getValueByType(color: Color, type: ColorType): string;
}
