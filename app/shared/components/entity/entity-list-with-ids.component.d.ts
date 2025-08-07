import { EntityListComponent } from "@shared/components/entity/entity-list.component";
import { Observable } from "rxjs";
import { BaseData } from "@shared/models/base-data";
import { EntityId } from "@shared/models/id/entity-id";
import { AliasFilterType } from "@shared/models/alias.models";
import { MatFormFieldAppearance } from "@angular/material/form-field";
/**
 * Bkav HoanNTH: IOTT-1811
 * form entity list select cho phép chọn các entity từ list entity truyền vào
 */
export declare class EntityListWithIdsComponent extends EntityListComponent {
    entityIdsValue: Array<string>;
    all: string;
    isAll: boolean;
    filterType: AliasFilterType;
    appearance: MatFormFieldAppearance;
    filterFn: (entity?: BaseData<EntityId>) => boolean;
    gridDisplayEntityFn: (entity?: BaseData<EntityId>) => string | undefined;
    set entityIds(ids: string[]);
    fetchEntities(searchText?: string): Observable<Array<BaseData<EntityId>>>;
    writeValue(values: Array<string> | null | Array<BaseData<EntityId>>): void;
    propagateChangeValue(): void;
    ngOnInit(): void;
    addAll(): void;
    getEntityList(): any[];
    remove(entity: BaseData<EntityId>): void;
}
