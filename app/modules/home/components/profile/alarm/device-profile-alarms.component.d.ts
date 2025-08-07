import { OnDestroy, OnInit } from '@angular/core';
import { AbstractControl, ControlValueAccessor, UntypedFormArray, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validator } from '@angular/forms';
import { Store } from '@ngrx/store';
import { AppState } from '@app/core/core.state';
import { DeviceProfileAlarm } from '@shared/models/device.models';
import { EntityId } from '@shared/models/id/entity-id';
export declare class DeviceProfileAlarmsComponent implements ControlValueAccessor, OnInit, Validator, OnDestroy {
    private store;
    private fb;
    deviceProfileAlarmsFormGroup: UntypedFormGroup;
    private requiredValue;
    get required(): boolean;
    set required(value: boolean);
    disabled: boolean;
    deviceProfileId: EntityId;
    private destroy$;
    private propagateChange;
    constructor(store: Store<AppState>, fb: UntypedFormBuilder);
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    ngOnInit(): void;
    ngOnDestroy(): void;
    get alarmsFormArray(): UntypedFormArray;
    setDisabledState(isDisabled: boolean): void;
    writeValue(alarms: Array<DeviceProfileAlarm> | null): void;
    trackByAlarm(index: number, alarmControl: AbstractControl): string;
    removeAlarm(index: number): void;
    addAlarm(): void;
    validate(c: UntypedFormControl): {
        alarms: {
            valid: boolean;
        };
    };
    private updateModel;
}
