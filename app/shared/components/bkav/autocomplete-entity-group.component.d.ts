import { EntityAutocompleteComponent } from "@shared/components/entity/entity-autocomplete.component";
import { EntityId } from "@shared/models/id/entity-id";
import { ControlValueAccessor, UntypedFormBuilder } from "@angular/forms";
import { BaseData } from "@shared/models/base-data";
import { EntityGroupId } from "@shared/models/id/entity-group-id";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { TranslateService } from "@ngx-translate/core";
import { EntityService } from "@core/http/entity.service";
import { EntityGroupsService } from "@core/http/entity-groups.service";
import { Observable } from "rxjs";
/**
 * Bkav HoanNTh: IOTT-570: component cho phép chọn 1 entity group của owner
 * @param group
 */
export declare class AutocompleteEntityGroupComponent extends EntityAutocompleteComponent implements ControlValueAccessor {
    store: Store<AppState>;
    translate: TranslateService;
    entityService: EntityService;
    fb: UntypedFormBuilder;
    private entityGroupService;
    required: boolean;
    ownerGroup: EntityId;
    groupType: string;
    isContainEntityGroupAll: boolean;
    constructor(store: Store<AppState>, translate: TranslateService, entityService: EntityService, fb: UntypedFormBuilder, entityGroupService: EntityGroupsService);
    setOwnerGroup(owner: EntityId): void;
    fetchEntities(searchText?: string): Observable<Array<BaseData<EntityGroupId>>>;
    condition(item: BaseData<EntityGroupId>): boolean;
    disable(disable: boolean): void;
}
