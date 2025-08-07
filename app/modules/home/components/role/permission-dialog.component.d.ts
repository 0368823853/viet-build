import { AfterViewInit } from '@angular/core';
import { DialogComponent } from "@shared/components/dialog.component";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { Router } from "@angular/router";
import { MatDialogRef } from "@angular/material/dialog";
import { ErrorStateMatcher } from "@angular/material/core";
import { UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { RoleService } from "@core/http/role.service";
import { EntityId } from "@shared/models/id/entity-id";
import { EntityType } from "../../../../shared/models/entity-type.models";
import { BaseData } from "@shared/models/base-data";
import { PermissionInfo, RolesModels, RoleTypeUpperCase } from "@shared/models/roles.models";
export interface AddPermissionDialogData {
    entityId: EntityId;
    isAdd: boolean;
    permission: PermissionInfo;
}
export declare class PermissionDialogComponent extends DialogComponent<PermissionDialogComponent, boolean> implements AfterViewInit {
    protected store: Store<AppState>;
    protected router: Router;
    data: AddPermissionDialogData;
    private roleService;
    private errorStateMatcher;
    dialogRef: MatDialogRef<PermissionDialogComponent, boolean>;
    fb: UntypedFormBuilder;
    permissionFormGroup: UntypedFormGroup;
    isAdd: boolean;
    entityType: typeof EntityType;
    role: RolesModels;
    protected readonly RoleTypeUpperCase: typeof RoleTypeUpperCase;
    childOwnerGroup: any;
    childRoleGroup: any;
    constructor(store: Store<AppState>, router: Router, data: AddPermissionDialogData, roleService: RoleService, errorStateMatcher: ErrorStateMatcher, dialogRef: MatDialogRef<PermissionDialogComponent, boolean>, fb: UntypedFormBuilder);
    /**
     * Bkav HienDTk: add permission
     */
    add(): void;
    cancel(): void;
    getRole(role: BaseData<EntityId>): void;
    ngAfterViewInit(): void;
}
