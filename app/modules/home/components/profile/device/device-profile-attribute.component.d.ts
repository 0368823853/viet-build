import { EventEmitter, OnDestroy, OnInit } from '@angular/core';
import { ControlValueAccessor, UntypedFormArray, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from "@angular/forms";
import { DeviceProfileAttribute } from "@shared/models/device.models";
import { MatDialog } from "@angular/material/dialog";
import { AliasFilterType } from "@shared/models/alias.models";
import { UtilsService } from "@core/services/utils.service";
/**
 * Bkav HoanNTH: [BKAV_FE_6] IOTT-1857: Form hiển thị giao diện 1 attribute config
 */
export declare class DeviceProfileAttributeComponent implements ControlValueAccessor, OnInit, OnDestroy, Validators {
    private fb;
    dialog: MatDialog;
    private utils;
    disabled: boolean;
    removeAlarm: EventEmitter<any>;
    separatorKeysCodes: number[];
    expanded: boolean;
    deviceProfileAttributesConfigurationForm: UntypedFormGroup;
    private destroy$;
    protected readonly AliasFilterType: typeof AliasFilterType;
    private propagateChangePending;
    private propagateChange;
    private modelValue;
    entitySelect: any;
    constructor(fb: UntypedFormBuilder, dialog: MatDialog, utils: UtilsService);
    ngOnInit(): void;
    ngOnDestroy(): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    writeValue(attr: DeviceProfileAttribute): void;
    setDisabledState(isDisabled: boolean): void;
    private updateModel;
    formatValue(value: any): any;
    openEditJSONDialog($event: Event): void;
    datePickerType(): string;
    validate(c: UntypedFormControl): {
        attributeConfigurations: {
            valid: boolean;
        };
    };
    get selectFormArray(): UntypedFormArray;
    removeSelectOption(index: number): void;
    addAttrConfig(): void;
    getCustomTranslationText(value: any): string;
    attrValueAsDate(attrValue: any): Date;
}
