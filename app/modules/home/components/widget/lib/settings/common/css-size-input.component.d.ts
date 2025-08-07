import { OnInit } from '@angular/core';
import { ControlValueAccessor, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validator } from '@angular/forms';
export declare class CssSizeInputComponent implements OnInit, ControlValueAccessor, Validator {
    private fb;
    get hostWidth(): string;
    get hostFlex(): string;
    disabled: boolean;
    required: boolean;
    requiredText: string;
    allowEmptyUnit: boolean;
    flex: boolean;
    cssSizeFormGroup: UntypedFormGroup;
    modelValue: string;
    private propagateChange;
    constructor(fb: UntypedFormBuilder);
    ngOnInit(): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    writeValue(value: string): void;
    validate(_c: UntypedFormControl): {
        cssSize: {
            valid: boolean;
        };
    };
    private updateModel;
}
