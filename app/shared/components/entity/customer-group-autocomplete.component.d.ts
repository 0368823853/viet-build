import { Observable } from "rxjs";
import { BaseData } from "@shared/models/base-data";
import { EntityId } from "@shared/models/id/entity-id";
import { EntityType } from "@shared/models/entity-type.models";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { TranslateService } from "@ngx-translate/core";
import { EntityService } from "@core/http/entity.service";
import { UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { EntityGroupId } from "@shared/models/id/entity-group-id";
import { EntityListComponent } from "@shared/components/entity/entity-list.component";
import { EntityGroupsService } from "@core/http/entity-groups.service";
export declare class CustomerGroupAutocompleteComponent extends EntityListComponent {
    translate: TranslateService;
    private entityGroupService;
    ownerGroup: EntityId;
    groupCustomersFormGroup: UntypedFormGroup;
    groups?: Array<BaseData<EntityGroupId>>;
    entityType: EntityType;
    constructor(store: Store<AppState>, translate: TranslateService, entityService: EntityService, fb: UntypedFormBuilder, entityGroupService: EntityGroupsService);
    setOwnerGroup(owner: EntityId): void;
    fetchEntities(searchText?: string): Observable<Array<BaseData<EntityGroupId>>>;
    condition(item: BaseData<EntityGroupId>): boolean;
    setCustomerGroup(item: BaseData<EntityGroupId>): void;
    /**
     * Bkav HienDTk: set entity type (IOTT-231)
     * @param entityType
     */
    setType(entityType: EntityType): void;
}
