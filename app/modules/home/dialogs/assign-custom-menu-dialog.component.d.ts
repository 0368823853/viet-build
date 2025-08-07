import { OnInit } from '@angular/core';
import { DialogComponent } from "@shared/components/dialog.component";
import { ErrorStateMatcher } from "@angular/material/core";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { Router } from "@angular/router";
import { MatDialogRef } from "@angular/material/dialog";
import { FormGroupDirective, NgForm, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup } from "@angular/forms";
import { EntityType } from "@shared/models/entity-type.models";
import { CustomMenu } from "@shared/models/custom-menu.model";
import { CustomMenuService } from "@core/http/custom-menu.service";
export interface AssignCustomMenuDialogData {
    customMenus: CustomMenu;
}
/**
 * Create by ThieuNN on 30/05/2025
 * BKAV_FE_19, IOTT-2916: Làm giao diện
 */
export declare class AssignCustomMenuDialogComponent extends DialogComponent<AssignCustomMenuDialogComponent, boolean> implements OnInit, ErrorStateMatcher {
    protected store: Store<AppState>;
    protected router: Router;
    data: AssignCustomMenuDialogData;
    private errorStateMatcher;
    dialogRef: MatDialogRef<AssignCustomMenuDialogComponent, boolean>;
    protected customMenuService: CustomMenuService;
    fb: UntypedFormBuilder;
    submitted: boolean;
    currentScope: string;
    assigneeType: string;
    customMenuId: string;
    assignCustomMenuFormGroup: UntypedFormGroup;
    constructor(store: Store<AppState>, router: Router, data: AssignCustomMenuDialogData, errorStateMatcher: ErrorStateMatcher, dialogRef: MatDialogRef<AssignCustomMenuDialogComponent, boolean>, customMenuService: CustomMenuService, fb: UntypedFormBuilder);
    ngOnInit(): void;
    updateForm(): void;
    isErrorState(control: UntypedFormControl | null, form: FormGroupDirective | NgForm | null): boolean;
    assign(): void;
    cancel(): void;
    loadAssignee(): void;
    protected readonly entityType: typeof EntityType;
}
