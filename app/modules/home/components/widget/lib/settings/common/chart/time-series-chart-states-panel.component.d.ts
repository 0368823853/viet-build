import { OnInit } from '@angular/core';
import { AbstractControl, ControlValueAccessor, UntypedFormArray, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validator } from '@angular/forms';
import { TimeSeriesChartStateSettings } from '@home/components/widget/lib/chart/time-series-chart.models';
export declare class TimeSeriesChartStatesPanelComponent implements ControlValueAccessor, OnInit, Validator {
    private fb;
    disabled: boolean;
    statesFormGroup: UntypedFormGroup;
    private propagateChange;
    constructor(fb: UntypedFormBuilder);
    ngOnInit(): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    writeValue(value: TimeSeriesChartStateSettings[] | undefined): void;
    validate(c: UntypedFormControl): {
        states: {
            valid: boolean;
        };
    };
    statesFormArray(): UntypedFormArray;
    trackByState(index: number, stateControl: AbstractControl): any;
    removeState(index: number): void;
    addState(): void;
    private prepareStatesFormArray;
}
