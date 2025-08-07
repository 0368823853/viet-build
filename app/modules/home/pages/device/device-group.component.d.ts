import { ChangeDetectorRef } from '@angular/core';
import { EntityComponent } from "@home/components/entity/entity.component";
import { EntityGroupModels } from "@shared/models/entity-group.models";
import { UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { TranslateService } from "@ngx-translate/core";
import { EntityTableConfig } from "@home/models/entity/entities-table-config.models";
import { DeviceInfo } from "@shared/models/device.models";
export declare class DeviceGroupComponent extends EntityComponent<EntityGroupModels> {
    protected store: Store<AppState>;
    protected translate: TranslateService;
    protected entityValue: EntityGroupModels;
    protected entitiesTableConfigValue: EntityTableConfig<EntityGroupModels>;
    protected fb: UntypedFormBuilder;
    protected cd: ChangeDetectorRef;
    constructor(store: Store<AppState>, translate: TranslateService, entityValue: EntityGroupModels, entitiesTableConfigValue: EntityTableConfig<EntityGroupModels>, fb: UntypedFormBuilder, cd: ChangeDetectorRef);
    buildForm(entity: EntityGroupModels): UntypedFormGroup;
    updateForm(entity: EntityGroupModels): void;
    onDeviceGroupIdCopied(event: any): void;
    isAssignedToCustomer(entity: DeviceInfo): boolean;
    hideDelete(): boolean;
}
