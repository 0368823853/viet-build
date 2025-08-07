import { OnInit } from '@angular/core';
import { ControlValueAccessor, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, ValidationErrors, Validator } from '@angular/forms';
import { Store } from '@ngrx/store';
import { AppState } from '@app/core/core.state';
import { DeviceProfileTransportConfiguration, DeviceTransportType } from '@shared/models/device.models';
export declare class DeviceProfileTransportConfigurationComponent implements ControlValueAccessor, OnInit, Validator {
    private store;
    private fb;
    deviceTransportType: typeof DeviceTransportType;
    deviceProfileTransportConfigurationFormGroup: UntypedFormGroup;
    disabled: boolean;
    isAdd: boolean;
    transportType: DeviceTransportType;
    private propagateChange;
    constructor(store: Store<AppState>, fb: UntypedFormBuilder);
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    ngOnInit(): void;
    setDisabledState(isDisabled: boolean): void;
    writeValue(value: DeviceProfileTransportConfiguration | null): void;
    private updateModel;
    validate(c: UntypedFormControl): ValidationErrors | null;
}
