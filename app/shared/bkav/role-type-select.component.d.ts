import { OnInit } from '@angular/core';
import { ControlValueAccessor, UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { TranslateService } from "@ngx-translate/core";
import { RoleTypeUpperCase } from "@shared/models/roles.models";
export declare class RoleTypeSelectComponent implements ControlValueAccessor, OnInit {
    translate: TranslateService;
    private fb;
    roleTypeFormGroup: UntypedFormGroup;
    modelValue: RoleTypeUpperCase | null;
    private requiredValue;
    get required(): boolean;
    set required(value: boolean);
    disabled: boolean;
    roleTypes: RoleTypeUpperCase[];
    private propagateChange;
    constructor(translate: TranslateService, fb: UntypedFormBuilder);
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    ngOnInit(): void;
    setDisabledState(isDisabled: boolean): void;
    writeValue(value: RoleTypeUpperCase | null): void;
    updateView(value: RoleTypeUpperCase | null): void;
    displayRoleTypeFn(type: string): string | undefined;
}
