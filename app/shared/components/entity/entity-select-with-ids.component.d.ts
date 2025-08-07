import { EntityAutocompleteComponent } from "@shared/components/entity/entity-autocomplete.component";
import { Observable } from "rxjs";
import { BaseData } from "@shared/models/base-data";
import { EntityId } from "@shared/models/id/entity-id";
import { AliasFilterType } from "@shared/models/alias.models";
/**
 * Bkav HoanNTH: IOTT-1811
 * form entity select cho phép chọn entity từ list entity truyền vào
 */
export declare class EntitySelectWithIdsComponent extends EntityAutocompleteComponent {
    entityIdsValue: Array<string>;
    filterType: AliasFilterType;
    set entityIds(ids: Array<string>);
    readonly: boolean;
    fetchEntities(searchText?: string): Observable<Array<BaseData<EntityId>>>;
    updateView(value: string | null, entity: BaseData<EntityId> | null): void;
    condition(item: BaseData<EntityId>): boolean;
    writeValue(value: string | EntityId | null): Promise<void>;
}
