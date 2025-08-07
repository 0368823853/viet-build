import { AfterViewInit, OnInit } from '@angular/core';
import { ControlValueAccessor, UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { EntityService } from "@core/http/entity.service";
import { TranslateService } from "@ngx-translate/core";
import { EntityType } from "@shared/models/entity-type.models";
export declare class RoleSelectComponent implements ControlValueAccessor, OnInit, AfterViewInit {
    private store;
    private entityService;
    translate: TranslateService;
    private fb;
    roleSelectFormGroup: UntypedFormGroup;
    modelValue: {
        roleType: any;
        roleId: any;
    };
    private propagateChange;
    constructor(store: Store<AppState>, entityService: EntityService, translate: TranslateService, fb: UntypedFormBuilder);
    ngAfterViewInit(): void;
    ngOnInit(): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    writeValue(obj: any): void;
    protected readonly EntityType: typeof EntityType;
    updateView(roleType: string | null, role: string | null): void;
}
