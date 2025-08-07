import { EntityId } from "@shared/models/id/entity-id";
import { EntityType } from "@shared/models/entity-type.models";
/**
 * Create by HoanNTh on 29/05/2023
 * id cua entity integrations
 */
export declare class SolutionTemplateId implements EntityId {
    entityType: EntityType;
    id: string;
    constructor(id: string);
}
