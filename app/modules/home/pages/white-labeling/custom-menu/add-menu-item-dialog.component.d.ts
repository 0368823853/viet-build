import { OnInit } from '@angular/core';
import { DialogComponent } from "@shared/components/dialog.component";
import { ErrorStateMatcher } from "@angular/material/core";
import { FormGroupDirective, NgForm, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup } from "@angular/forms";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { Router } from "@angular/router";
import { MatDialogRef } from "@angular/material/dialog";
import { CustomMenuService } from "@core/http/custom-menu.service";
import { EntityType } from "@shared/models/entity-type.models";
import { CustomMenuItemLinkType, CustomMenuItemType, HomeType, MenuItem, MenuItemType } from "@shared/models/custom-menu.model";
import { TranslateService } from "@ngx-translate/core";
/**
 * Create by ThieuNN on 03/06/2025
 * BKAV_FE_19, IOTT-3066: Làm giao diện
 */
export declare class AddMenuItemDialogComponent extends DialogComponent<AddMenuItemDialogComponent, MenuItem> implements OnInit, ErrorStateMatcher {
    protected store: Store<AppState>;
    protected router: Router;
    data: MenuItem;
    private errorStateMatcher;
    dialogRef: MatDialogRef<AddMenuItemDialogComponent, MenuItem>;
    protected customMenuService: CustomMenuService;
    protected translate: TranslateService;
    fb: UntypedFormBuilder;
    addMenuItemFormGroup: UntypedFormGroup;
    submitted: boolean;
    menuTypes: CustomMenuItemType;
    isAddCustomMenu: boolean;
    hideItemType: boolean;
    constructor(store: Store<AppState>, router: Router, data: MenuItem, errorStateMatcher: ErrorStateMatcher, dialogRef: MatDialogRef<AddMenuItemDialogComponent, MenuItem>, customMenuService: CustomMenuService, translate: TranslateService, fb: UntypedFormBuilder);
    isErrorState(control: UntypedFormControl | null, form: FormGroupDirective | NgForm | null): boolean;
    ngOnInit(): void;
    cancel(): void;
    add(): void;
    mapFormValueToMenuItem(formValue: any): MenuItem;
    updateForm(): void;
    private updateDashboardIdValidators;
    private updateUrlValidators;
    protected hideLinkSection(): boolean;
    readonly entityType: typeof EntityType;
    readonly CustomMenuItemLinkType: typeof CustomMenuItemLinkType;
    protected readonly CustomMenuItemType: typeof CustomMenuItemType;
    protected readonly MenuItemType: typeof MenuItemType;
    protected readonly HomeType: typeof HomeType;
}
