import { AfterViewInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { FormBuilder, FormGroup } from '@angular/forms';
import { EntityType } from '@shared/models/entity-type.models';
import { EntityTableConfig } from '@home/models/entity/entities-table-config.models';
import { DialogComponent } from "@shared/components/dialog.component";
import { Router } from "@angular/router";
import { MatDialogRef } from "@angular/material/dialog";
import { BaseData, HasId } from "@shared/models/base-data";
import { EntityId } from "@shared/models/id/entity-id";
import { EntityGroupInfo } from "@shared/models/entity-group.models";
import { Asset } from "@shared/models/asset.models";
import { AssetService } from "@core/http/asset.service";
export interface AssetAddDialogData<T extends BaseData<HasId>> {
    entitiesTableConfig: EntityTableConfig<T>;
    ownerId?: T;
    group?: EntityGroupInfo;
}
export declare class AddAssetDialogComponent extends DialogComponent<AddAssetDialogComponent, Asset> implements AfterViewInit {
    protected store: Store<AppState>;
    protected router: Router;
    dialogRef: MatDialogRef<AddAssetDialogComponent, Asset>;
    private assetService;
    private fb;
    data: AssetAddDialogData<BaseData<EntityId>>;
    entityForm: FormGroup;
    childOwnerGroup: any;
    protected readonly EntityType: typeof EntityType;
    constructor(store: Store<AppState>, router: Router, dialogRef: MatDialogRef<AddAssetDialogComponent, Asset>, assetService: AssetService, fb: FormBuilder, data: AssetAddDialogData<BaseData<EntityId>>);
    onAssetProfileUpdated(): void;
    cancel(): void;
    add(): void;
    createAsset(): import("rxjs").Observable<Asset>;
    isDefaultOwner(): boolean;
    ngAfterViewInit(): void;
}
