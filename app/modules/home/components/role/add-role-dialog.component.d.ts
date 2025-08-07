import { DialogComponent } from "@shared/components/dialog.component";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { Router } from "@angular/router";
import { MatDialogRef } from "@angular/material/dialog";
import { FormBuilder, UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { BreakpointObserver } from "@angular/cdk/layout";
import { TranslateService } from "@ngx-translate/core";
import { BaseData, HasId } from "@shared/models/base-data";
import { EntityId } from "@shared/models/id/entity-id";
import { RoleService } from "@core/http/role.service";
import { RoleType } from "@shared/models/roles.models";
import { EntityTableConfig } from "@home/models/entity/entities-table-config.models";
export interface Permission {
    resource: string;
    operations: string[];
}
export interface AddRoleData<T extends BaseData<HasId>> {
    entitiesTableConfig: EntityTableConfig<T>;
    solutionId?: string;
}
export declare class AddRoleDialogComponent extends DialogComponent<AddRoleDialogComponent, boolean> {
    protected store: Store<AppState>;
    protected router: Router;
    dialogRef: MatDialogRef<AddRoleDialogComponent, boolean>;
    private _formBuilder;
    private fb;
    private breakpointObserver;
    private translate;
    private roleService;
    data: AddRoleData<BaseData<EntityId>>;
    roleFormGroup: UntypedFormGroup;
    permissions: Array<Permission>;
    resource: string[];
    operations: string[];
    entityType: string[];
    RoleType: typeof RoleType;
    indexResource: number;
    types: RoleType[];
    listPermissionGroup: any;
    constructor(store: Store<AppState>, router: Router, dialogRef: MatDialogRef<AddRoleDialogComponent, boolean>, _formBuilder: FormBuilder, fb: UntypedFormBuilder, breakpointObserver: BreakpointObserver, translate: TranslateService, roleService: RoleService, data: AddRoleData<BaseData<EntityId>>);
    /**
     * click dong dialog
     */
    cancel(): void;
    /**
     * Add Role
     */
    add(): void;
    addPermission(): void;
    deletePermission(i: number): void;
    addRole(): void;
    clickResource(i: number): void;
    changeMess(permissions: Array<Permission>): void;
    onPermissionsChanged(permissions: any): void;
}
