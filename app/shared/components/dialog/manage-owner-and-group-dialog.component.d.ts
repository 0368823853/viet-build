import { AfterViewInit } from '@angular/core';
import { DialogComponent } from "@shared/components/dialog.component";
import { EntityId } from "@shared/models/id/entity-id";
import { BaseData, HasId } from "@shared/models/base-data";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { Router } from "@angular/router";
import { MatDialog, MatDialogRef } from "@angular/material/dialog";
import { UntypedFormBuilder } from "@angular/forms";
import { EntityGroupsService } from "@core/http/entity-groups.service";
import { OwnerService } from "@core/http/owner.service";
import { EntityType } from "@shared/models/entity-type.models";
import { HasGroup } from "@shared/models/id/has-group";
export interface ManageOwnerAndGroupDialogData {
    entityId: EntityId;
    entity: HasGroup;
    owner?: BaseData<HasId>;
    defaultOwner?: boolean;
}
export declare class ManageOwnerAndGroupDialogComponent extends DialogComponent<ManageOwnerAndGroupDialogComponent, boolean> implements AfterViewInit {
    protected store: Store<AppState>;
    protected router: Router;
    dialogRef: MatDialogRef<ManageOwnerAndGroupDialogComponent, boolean>;
    data: ManageOwnerAndGroupDialogData;
    private fb;
    private dialog;
    private entityGroupService;
    private ownerService;
    childOwnerGroup: any;
    currentGroups: String[];
    constructor(store: Store<AppState>, router: Router, dialogRef: MatDialogRef<ManageOwnerAndGroupDialogComponent, boolean>, data: ManageOwnerAndGroupDialogData, fb: UntypedFormBuilder, dialog: MatDialog, entityGroupService: EntityGroupsService, ownerService: OwnerService);
    ngAfterViewInit(): void;
    cancel(): void;
    update(): void;
    protected readonly EntityType: typeof EntityType;
}
