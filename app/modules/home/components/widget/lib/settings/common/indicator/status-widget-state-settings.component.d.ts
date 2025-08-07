import { OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { ControlValueAccessor, UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { StatusWidgetLayout, StatusWidgetStateSettings } from '@home/components/widget/lib/indicator/status-widget.models';
export declare class StatusWidgetStateSettingsComponent implements OnInit, OnChanges, ControlValueAccessor {
    private fb;
    StatusWidgetLayout: typeof StatusWidgetLayout;
    disabled: boolean;
    layout: StatusWidgetLayout;
    private modelValue;
    private propagateChange;
    stateSettingsFormGroup: UntypedFormGroup;
    constructor(fb: UntypedFormBuilder);
    ngOnInit(): void;
    ngOnChanges(changes: SimpleChanges): void;
    registerOnChange(fn: any): void;
    registerOnTouched(_fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    writeValue(value: StatusWidgetStateSettings): void;
    private updateValidators;
    private updateModel;
}
