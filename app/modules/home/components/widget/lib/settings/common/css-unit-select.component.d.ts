import { OnInit } from '@angular/core';
import { ControlValueAccessor, UntypedFormControl } from '@angular/forms';
import { cssUnit } from '@shared/models/widget-settings.models';
export declare class CssUnitSelectComponent implements OnInit, ControlValueAccessor {
    disabled: boolean;
    allowEmpty: boolean;
    width: string;
    cssUnitsList: readonly ["px", "em", "%", "rem", "pt", "pc", "in", "cm", "mm", "ex", "ch", "vw", "vh", "vmin", "vmax"];
    cssUnitFormControl: UntypedFormControl;
    modelValue: cssUnit;
    private propagateChange;
    constructor();
    ngOnInit(): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    writeValue(value: cssUnit): void;
    updateModel(value: cssUnit): void;
}
