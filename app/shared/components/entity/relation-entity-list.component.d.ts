import { Observable } from 'rxjs';
import { EntityInfo } from '@shared/models/entity.models';
import { EntityFilter } from '@shared/models/query/query.models';
import { BaseData } from "@shared/models/base-data";
import { EntityId } from "@shared/models/id/entity-id";
import { EntityListWithIdsComponent } from "@shared/components/entity/entity-list-with-ids.component";
export declare class RelationEntityListComponent extends EntityListWithIdsComponent {
    entityFilter: EntityFilter;
    fetchEntities(searchText?: string): Observable<Array<BaseData<EntityId>>>;
    getEntityInfos(searchText: string): Observable<Array<BaseData<EntityId>>>;
    toBaseData(entityInfo: EntityInfo): BaseData<EntityId>;
    addAll(): void;
}
