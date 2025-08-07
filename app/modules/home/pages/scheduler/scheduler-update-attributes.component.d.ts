import { AfterViewInit, OnInit } from '@angular/core';
import { AbstractControl, ControlValueAccessor, FormArray, FormBuilder, FormGroup, ValidationErrors, Validator } from '@angular/forms';
import { TargetType } from '@app/shared/models/scheduler-event.models';
import { AttributeScope, EntityType } from '@app/shared/public-api';
/**
 * Created by TienPVd on 14/07/2025
 * BKAV_FE_24, IOTT-3302: Component scheduler configuration cho type update attributes
 */
export declare class SchedulerUpdateAttributesComponent implements ControlValueAccessor, OnInit, Validator, AfterViewInit {
    private fb;
    configurationFormGroup: FormGroup;
    disabled: boolean;
    private onChangeCallback;
    private onTouchedCallback;
    readonly EntityType: typeof EntityType;
    readonly TargetType: typeof TargetType;
    readonly AttributeScope: typeof AttributeScope;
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
    addAttribute(): void;
    removeAttribute(i: number): void;
    showSelecEntityAttributesScope(): boolean;
    get entityGroupType(): any;
    get entityGroupOwner(): any;
    get targetType(): TargetType;
    get attributesFormArray(): FormArray;
    private getTransformedValue;
    private updateFormBasedOnType;
}
