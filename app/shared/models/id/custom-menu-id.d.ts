import { EntityId } from "@shared/models/id/entity-id";
import { EntityType } from "@shared/models/entity-type.models";
/**
 * Create by ThieuNN on 12/05/2025
 * BKAV_FE_19, IOTT-2915: Làm giao diện
 */
export declare class CustomMenuId implements EntityId {
    entityType: EntityType;
    id: string;
    constructor(id: string);
}
