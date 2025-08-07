import { EntityId } from "@shared/models/id/entity-id";
import { EntityType } from "@shared/models/entity-type.models";
/**
 * Create by HienDTk on 29/09/2023
 * group permission id
 */
export declare class GroupPermissionId implements EntityId {
    entityType: EntityType.GROUP_PERMISSION;
    id: string;
    constructor(id: string);
}
