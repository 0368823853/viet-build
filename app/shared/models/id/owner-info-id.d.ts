import { EntityId } from "@shared/models/id/entity-id";
import { EntityType } from "@shared/models/entity-type.models";
/**
 * Create by Hien
 */
export declare class OwnerInfoId implements EntityId {
    entityType: EntityType.OWNER_INFO;
    id: string;
    constructor(id: string);
}
