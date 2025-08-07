import { DialogComponent } from "@shared/components/dialog.component";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { Router } from "@angular/router";
import { MatDialogRef } from "@angular/material/dialog";
import { FormBuilder } from "@angular/forms";
import { EntityId } from "@shared/models/id/entity-id";
import { EntityTableConfig } from "@home/models/entity/entities-table-config.models";
import { EntityGroupModels } from "@shared/models/entity-group.models";
import { EntityGroupsService } from "@core/http/entity-groups.service";
export interface ShareEntityGroupDialogData {
    entitiesTableConfig: EntityTableConfig<EntityGroupModels>;
    entityId: EntityId;
}
export declare class ShareEntityGroupDialogComponent extends DialogComponent<ShareEntityGroupDialogComponent, boolean> {
    protected store: Store<AppState>;
    protected router: Router;
    dialogRef: MatDialogRef<ShareEntityGroupDialogComponent, boolean>;
    private _formBuilder;
    data: ShareEntityGroupDialogData;
    private entityGroupService;
    childShareEntityGroup: any;
    constructor(store: Store<AppState>, router: Router, dialogRef: MatDialogRef<ShareEntityGroupDialogComponent, boolean>, _formBuilder: FormBuilder, data: ShareEntityGroupDialogData, entityGroupService: EntityGroupsService);
    /**
     * Bkav HienDTk: click cancel
     */
    cancel(): void;
    /**
     * Bkav HienDTk: click nut share
     */
    share(): void;
}
