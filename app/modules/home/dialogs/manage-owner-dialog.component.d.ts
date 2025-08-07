import { OnInit } from '@angular/core';
import { ErrorStateMatcher } from "@angular/material/core";
import { DialogComponent } from "@shared/components/dialog.component";
import { FormGroupDirective, NgForm, UntypedFormBuilder, UntypedFormControl } from "@angular/forms";
import { EntityType } from "@shared/models/entity-type.models";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { Router } from "@angular/router";
import { MatDialogRef } from "@angular/material/dialog";
import { TranslateService } from "@ngx-translate/core";
import { BaseData } from "@shared/models/base-data";
import { EntityId } from "@shared/models/id/entity-id";
import { OwnerService } from "@core/http/owner.service";
import { DialogService } from "@core/services/dialog.service";
/**
 * Bkav KienNTm: BKAV_FE_18: IOTT-241: Change owner khi tích chọn nhiều entity
 */
export interface ManageOwnerDialogData {
    entityIds: Array<EntityId>;
    entityType: EntityType;
}
export declare class ManageOwnerDialogComponent extends DialogComponent<ManageOwnerDialogComponent, boolean> implements OnInit, ErrorStateMatcher {
    protected store: Store<AppState>;
    protected router: Router;
    data: ManageOwnerDialogData;
    private errorStateMatcher;
    dialogRef: MatDialogRef<ManageOwnerDialogComponent, boolean>;
    fb: UntypedFormBuilder;
    private translate;
    private ownerService;
    private dialogService;
    submitted: boolean;
    ownerRequiredText: string;
    ownerLabelText: string;
    owner: BaseData<EntityId>;
    protected readonly EntityType: typeof EntityType;
    constructor(store: Store<AppState>, router: Router, data: ManageOwnerDialogData, errorStateMatcher: ErrorStateMatcher, dialogRef: MatDialogRef<ManageOwnerDialogComponent, boolean>, fb: UntypedFormBuilder, translate: TranslateService, ownerService: OwnerService, dialogService: DialogService);
    isErrorState(control: UntypedFormControl | null, form: FormGroupDirective | NgForm | null): boolean;
    ngOnInit(): void;
    ownerChange(owner: BaseData<EntityId>): void;
    cancel(): void;
    changeOwner(): void;
}
