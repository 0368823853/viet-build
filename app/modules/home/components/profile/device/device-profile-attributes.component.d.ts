import { OnDestroy, OnInit } from '@angular/core';
import { ControlValueAccessor, UntypedFormArray, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from "@angular/forms";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { DeviceProfileAttribute } from "@shared/models/device.models";
/**
 * Bkav HoanNTH: IOTT-1857: Form hiển thị các attribute config đã có và nút add attribute config
 */
export declare class DeviceProfileAttributesComponent implements ControlValueAccessor, OnInit, OnDestroy, Validators {
    private store;
    private fb;
    deviceProfileAttributesFormGroup: UntypedFormGroup;
    private destroy$;
    disabled: boolean;
    private propagateChange;
    constructor(store: Store<AppState>, fb: UntypedFormBuilder);
    ngOnInit(): void;
    ngOnDestroy(): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    writeValue(attrs: Array<DeviceProfileAttribute> | null): void;
    removeAlarm(index: number): void;
    addAttrConfig(): void;
    validate(c: UntypedFormControl): {
        attributeConfigurations: {
            valid: boolean;
        };
    };
    private updateModel;
    get attrsFormArray(): UntypedFormArray;
}
