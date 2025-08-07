import { ChangeDetectorRef } from '@angular/core';
import { EntityComponent } from "@home/components/entity/entity.component";
import { RolesModels, RoleType, RoleTypeUpperCase } from "@shared/models/roles.models";
import { UntypedFormArray, UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { TranslateService } from "@ngx-translate/core";
import { EntityTableConfig } from "@home/models/entity/entities-table-config.models";
import { Permission } from "@home/components/role/add-role-dialog.component";
import { EntityType } from "../../../../shared/models/entity-type.models";
import { DataKeyType } from "../../../../shared/models/telemetry/telemetry.models";
export declare class RolesComponent extends EntityComponent<RolesModels> {
    protected store: Store<AppState>;
    protected translate: TranslateService;
    protected entityValue: RolesModels;
    protected entitiesTableConfigValue: EntityTableConfig<RolesModels>;
    fb: UntypedFormBuilder;
    protected cd: ChangeDetectorRef;
    permissions: Array<Permission>;
    operationGroup: string[];
    permissionGroups: string[];
    disabled: boolean;
    placeholderText: any;
    types: RoleTypeUpperCase[];
    constructor(store: Store<AppState>, translate: TranslateService, entityValue: RolesModels, entitiesTableConfigValue: EntityTableConfig<RolesModels>, fb: UntypedFormBuilder, cd: ChangeDetectorRef);
    buildForm(entity: RolesModels): UntypedFormGroup;
    updateForm(entity: RolesModels): void;
    pushPermission(entity: RolesModels): void;
    /**
     * Bkav HienDtk: copy role id
     * @param $event
     */
    onRoleIdCopied($event: any): void;
    protected readonly RoleType: typeof RoleType;
    protected readonly RoleTypeUpperCase: typeof RoleTypeUpperCase;
    protected readonly EntityType: typeof EntityType;
    protected readonly DataKeyType: typeof DataKeyType;
    deletePermission(i: number): void;
    addPermission(): void;
    get permissionsFormArray(): UntypedFormArray;
    prepareFormValue(formValue: any): any;
    convertType(value: string): string;
    onPermissionsChanged(permissions: any): void;
    changeMess(permissions: Array<Permission>): void;
    hideDelete(): boolean;
}
