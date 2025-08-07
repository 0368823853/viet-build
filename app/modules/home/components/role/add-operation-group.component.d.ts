import { ElementRef, EventEmitter } from '@angular/core';
import { ControlValueAccessor, UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { DeviceProfileService } from "@core/http/device-profile.service";
import { TranslateService } from "@ngx-translate/core";
import { MatChipGrid, MatChipInputEvent } from "@angular/material/chips";
import { MatAutocomplete, MatAutocompleteSelectedEvent } from "@angular/material/autocomplete";
import { Observable } from "rxjs";
export declare class AddOperationGroupComponent implements ControlValueAccessor {
    fb: UntypedFormBuilder;
    private deviceProfileService;
    private translate;
    permissionsChanged: EventEmitter<any>;
    modelValue: Array<string> | null;
    permissionGroups: string[];
    entityListFormGroup: UntypedFormGroup;
    valueSelectGroupPermission: string;
    entityInput: ElementRef<HTMLInputElement>;
    chipList: MatChipGrid;
    matAutocomplete: MatAutocomplete;
    keyInput: ElementRef<HTMLInputElement>;
    disabled: boolean;
    placeholderText: any;
    filteredPermissionGroup: Observable<string[]>;
    allGroupPermission: string[];
    private requiredValue;
    private propagateChange;
    private dirty;
    get required(): boolean;
    set disableView(isEdit: boolean);
    set setData(permissionGroups: string[]);
    constructor(fb: UntypedFormBuilder, deviceProfileService: DeviceProfileService, translate: TranslateService);
    /**
     * Bkav HienDTk xoa phan tu trong group permission
     * @param permissionGroup
     */
    remove(permissionGroup: string): void;
    addGroupPermission(event: MatChipInputEvent): void;
    /**
     * Bkav HienDTk: khi select chon group permission
     * @param event
     */
    selected(event: MatAutocompleteSelectedEvent): void;
    private _filter;
    writeValue(value: string[] | null): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    onFocus(): void;
    addPermission(key: string): void;
    clear(value?: string, emitEvent?: boolean): void;
    setDisabledState(isDisabled: boolean): void;
    /**
     * Convert chu hoa thanh chu thuong va bo gach duoi
     * @param permission
     */
    convertPermission(permission: string): string;
    gridDisplayEntityFn(permission?: string): string | undefined;
}
