import { AfterViewInit, OnInit } from '@angular/core';
import { AbstractControl, ControlValueAccessor, FormBuilder, FormGroup, ValidationErrors, Validator } from '@angular/forms';
import { TargetType } from '@app/shared/models/scheduler-event.models';
import { EntityType } from '@app/shared/public-api';
/**
 * Created by TienPVd on 21/07/2025
 * BKAV_FE_24, IOTT-3448: Component scheduler configuration cho custom type
 */
export declare class ScheduleCustomTypeComponent implements ControlValueAccessor, OnInit, Validator, AfterViewInit {
    private fb;
    configurationFormGroup: FormGroup;
    disabled: boolean;
    private onChangeCallback;
    private onTouchedCallback;
    readonly EntityType: typeof EntityType;
    readonly TargetType: typeof TargetType;
    readonly listEntityTypes: EntityType[];
    readonly listGroupTypes: EntityType[];
    constructor(fb: FormBuilder);
    ngOnInit(): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    writeValue(value: any): void;
    validate(control: AbstractControl): ValidationErrors | null;
    ngAfterViewInit(): void;
    get entityGroupType(): any;
    get entityGroupOwner(): any;
    get targetType(): TargetType;
    private updateFormBasedOnType;
}
