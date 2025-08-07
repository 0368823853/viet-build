import { EventEmitter } from '@angular/core';
import { ControlValueAccessor } from '@angular/forms';
export declare class TbCheckboxComponent implements ControlValueAccessor {
    innerValue: boolean;
    disabled: boolean;
    trueValue: any;
    falseValue: any;
    valueChange: EventEmitter<any>;
    private propagateChange;
    onHostChange(ev: any): void;
    modelChange($event: any): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    writeValue(obj: any): void;
}
