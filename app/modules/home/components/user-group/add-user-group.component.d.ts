import { DialogComponent } from "@shared/components/dialog.component";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { Router } from "@angular/router";
import { MatDialogRef } from "@angular/material/dialog";
import { FormBuilder, UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { BaseData, HasId } from "@shared/models/base-data";
import { EntityId } from "@shared/models/id/entity-id";
import { EntityGroupsService } from "@core/http/entity-groups.service";
import { EntityType } from "@shared/models/entity-type.models";
import { EntityTableConfig } from "@home/models/entity/entities-table-config.models";
export interface AddUserGroupData<T extends BaseData<HasId>> {
    entitiesTableConfig: EntityTableConfig<T>;
    owner?: T;
}
/**
 * Create by MinhNTn on 28/06/2023
 * component thêm mới user group
 */
export declare class AddUserGroupComponent extends DialogComponent<AddUserGroupComponent, boolean> {
    protected store: Store<AppState>;
    protected router: Router;
    dialogRef: MatDialogRef<AddUserGroupComponent, boolean>;
    private _formBuilder;
    data: AddUserGroupData<BaseData<EntityId>>;
    private fb;
    private entityGroupService;
    userGroupFormGroup: UntypedFormGroup;
    entityType: typeof EntityType;
    constructor(store: Store<AppState>, router: Router, dialogRef: MatDialogRef<AddUserGroupComponent, boolean>, _formBuilder: FormBuilder, data: AddUserGroupData<BaseData<EntityId>>, fb: UntypedFormBuilder, entityGroupService: EntityGroupsService);
    cancel(): void;
    add(): void;
}
