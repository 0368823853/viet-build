import { EntityId } from "@shared/models/id/entity-id";
import { EntityType } from "@shared/models/entity-type.models";
/**
 * Create by HienDTk on 25/05/2023
 * id cua entity integrations
 */
export declare class IntegrationsId implements EntityId {
    entityType: EntityType.INTEGRATIONS;
    id: string;
    constructor(id: string);
}
