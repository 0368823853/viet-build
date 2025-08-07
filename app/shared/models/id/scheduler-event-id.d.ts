import { EntityId } from "@shared/models/id/entity-id";
import { EntityType } from "@shared/models/entity-type.models";
/**
 * Create by MinhNTn on 06/09/2023
 * id cua entity scheduler event
 */
export declare class SchedulerEventId implements EntityId {
    entityType: EntityType.SCHEDULER_EVENT;
    id: string;
    constructor(id: string);
}
