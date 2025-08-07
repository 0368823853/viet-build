import { EntityId } from "@shared/models/id/entity-id";
import { EntityType } from "@shared/models/entity-type.models";
/**
 * Create by HienDTk on 29/09/2023
 * role id
 */
export declare class RoleId implements EntityId {
    entityType: EntityType.ROLE;
    id: string;
    constructor(id: string);
}
