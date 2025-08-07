import { EntityListComponent } from "@shared/components/entity/entity-list.component";
import { EntityId } from "@shared/models/id/entity-id";
import { UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { BaseData } from "@shared/models/base-data";
import { EntityGroupId } from "@shared/models/id/entity-group-id";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { TranslateService } from "@ngx-translate/core";
import { EntityService } from "@core/http/entity.service";
import { EntityGroupsService } from "@core/http/entity-groups.service";
import { Observable } from "rxjs";
import { EntityGroupInfo } from "@shared/models/entity-group.models";
export declare class GroupAutocompleteComponent extends EntityListComponent {
    translate: TranslateService;
    private entityGroupService;
    ownerGroup: EntityId;
    groupFormGroup: UntypedFormGroup;
    groups?: Array<BaseData<EntityGroupId>>;
    groupType: string;
    constructor(store: Store<AppState>, translate: TranslateService, entityService: EntityService, fb: UntypedFormBuilder, entityGroupService: EntityGroupsService);
    setOwnerGroup(owner: EntityId): void;
    fetchEntities(searchText?: string): Observable<Array<BaseData<EntityGroupId>>>;
    condition(item: BaseData<EntityGroupId>): boolean;
    setGroups(items: BaseData<EntityGroupId>[]): void;
    /**
     * Bkav HienDTk: set group IOTT-364
     * @param group
     */
    setGroup(group: EntityGroupInfo): void;
    disable(disable: boolean): void;
}
