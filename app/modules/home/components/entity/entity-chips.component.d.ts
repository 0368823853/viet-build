import { BaseData } from '@shared/models/base-data';
import { EntityId } from '@shared/models/id/entity-id';
export declare class EntityChipsComponent {
    set entity(value: BaseData<EntityId>);
    get entity(): BaseData<EntityId>;
    entityDetailsPrefixUrl: string;
    subEntities: Array<BaseData<EntityId>>;
    private entityValue?;
    private subEntitiesKey;
    update(): void;
}
