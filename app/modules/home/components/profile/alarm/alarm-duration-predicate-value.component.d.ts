import { OnInit } from '@angular/core';
import { ControlValueAccessor, UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { DynamicValueSourceType, FilterPredicateValue } from '@shared/models/query/query.models';
import { AlarmConditionType } from '@shared/models/device.models';
export declare class AlarmDurationPredicateValueComponent implements ControlValueAccessor, OnInit {
    private fb;
    private readonly inheritModeForSources;
    set alarmConditionType(alarmConditionType: AlarmConditionType);
    defaultValuePlaceholder: string;
    defaultValueRequiredError: string;
    defaultValueRangeError: string;
    defaultValuePatternError: string;
    dynamicValueSourceTypes: DynamicValueSourceType[];
    dynamicValueSourceTypeTranslations: Map<DynamicValueSourceType, string>;
    alarmDurationPredicateValueFormGroup: UntypedFormGroup;
    dynamicMode: boolean;
    inheritMode: boolean;
    private propagateChange;
    constructor(fb: UntypedFormBuilder);
    ngOnInit(): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    writeValue(predicateValue: FilterPredicateValue<string | number | boolean>): void;
    private updateModel;
    private updateShowInheritMode;
}
