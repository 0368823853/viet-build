import { OnDestroy, OnInit } from '@angular/core';
import { ControlValueAccessor, UntypedFormBuilder, UntypedFormGroup, ValidationErrors, Validator } from '@angular/forms';
import { FullTimeUnit, TimeUnit, TimeUnitMilli } from '@shared/models/time/time.models';
export declare class TimeUnitSelectComponent implements OnInit, OnDestroy, ControlValueAccessor, Validator {
    private fb;
    timeUnitSelectFormGroup: UntypedFormGroup;
    timeUnits: (TimeUnit | TimeUnitMilli.MILLISECONDS)[];
    timeUnitTranslations: Map<FullTimeUnit, string>;
    private destroy$;
    private timeUnitToTimeMap;
    private timeToTimeUnitMap;
    disabled: boolean;
    labelText: string;
    requiredText: string;
    patternText: string;
    minTime: number;
    minText: string;
    private propagateChange;
    constructor(fb: UntypedFormBuilder);
    ngOnInit(): void;
    ngOnDestroy(): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    writeValue(value: number): void;
    validate(): ValidationErrors | null;
    private updateModel;
    private calculateTimeUnit;
}
