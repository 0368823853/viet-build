import { OnInit } from '@angular/core';
import { AbstractControl, ControlValueAccessor, UntypedFormArray, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validator } from '@angular/forms';
import { TimeSeriesChartThreshold, TimeSeriesChartYAxisId } from '@home/components/widget/lib/chart/time-series-chart.models';
import { IAliasController } from '@core/api/widget-api.models';
import { DataKeysCallbacks } from '@home/components/widget/config/data-keys.component.models';
import { Datasource, WidgetConfig } from '@shared/models/widget.models';
export declare class TimeSeriesChartThresholdsPanelComponent implements ControlValueAccessor, OnInit, Validator {
    private fb;
    disabled: boolean;
    aliasController: IAliasController;
    dataKeyCallbacks: DataKeysCallbacks;
    datasource: Datasource;
    widgetConfig: WidgetConfig;
    yAxisIds: TimeSeriesChartYAxisId[];
    hideYAxis: boolean;
    thresholdsFormGroup: UntypedFormGroup;
    private propagateChange;
    constructor(fb: UntypedFormBuilder);
    ngOnInit(): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    writeValue(value: TimeSeriesChartThreshold[] | undefined): void;
    validate(c: UntypedFormControl): {
        thresholds: {
            valid: boolean;
        };
    };
    thresholdsFormArray(): UntypedFormArray;
    trackByThreshold(index: number, thresholdControl: AbstractControl): any;
    removeThreshold(index: number): void;
    addThreshold(): void;
    private prepareThresholdsFormArray;
    private checkLatestDataKeys;
    private updateLatestDataKeys;
    private isThresholdKey;
}
