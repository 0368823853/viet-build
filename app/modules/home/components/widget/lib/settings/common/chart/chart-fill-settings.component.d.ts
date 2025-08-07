import { OnInit } from '@angular/core';
import { ControlValueAccessor, UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { ChartFillSettings, ChartFillType } from '@home/components/widget/lib/chart/chart.models';
export declare class ChartFillSettingsComponent implements OnInit, ControlValueAccessor {
    protected store: Store<AppState>;
    private fb;
    chartFillTypes: ChartFillType[];
    chartFillTypeTranslationMap: Map<ChartFillType, string>;
    ChartFillType: typeof ChartFillType;
    disabled: boolean;
    titleText: string;
    fillNoneTitle: string;
    private modelValue;
    private propagateChange;
    fillSettingsFormGroup: UntypedFormGroup;
    constructor(store: Store<AppState>, fb: UntypedFormBuilder);
    ngOnInit(): void;
    registerOnChange(fn: any): void;
    registerOnTouched(_fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    writeValue(value: ChartFillSettings): void;
    private updateValidators;
    private updateModel;
}
