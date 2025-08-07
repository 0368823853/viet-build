import { ChangeDetectorRef } from '@angular/core';
import { EntityComponent } from "@home/components/entity/entity.component";
import { EntityGroupModels } from "@shared/models/entity-group.models";
import { UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { Store } from '@ngrx/store';
import { AppState } from "@core/core.state";
import { EntityTableConfig } from "@home/models/entity/entities-table-config.models";
export declare class EntityGroupComponent extends EntityComponent<EntityGroupModels> {
    protected store: Store<AppState>;
    entityValue: EntityGroupModels;
    protected entitiesTableConfigValue: EntityTableConfig<EntityGroupModels>;
    fb: UntypedFormBuilder;
    protected cd: ChangeDetectorRef;
    constructor(store: Store<AppState>, entityValue: EntityGroupModels, entitiesTableConfigValue: EntityTableConfig<EntityGroupModels>, fb: UntypedFormBuilder, cd: ChangeDetectorRef);
    buildForm(entity: EntityGroupModels): UntypedFormGroup;
    updateForm(entity: EntityGroupModels): void;
}
