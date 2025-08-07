import { EntityId } from './entity-id';
import { EntityType } from '@shared/models/entity-type.models';
/**
 * Created by Bkav TienPVd on 02/07/2025
 * BKAV_FE_24, IOTT-3301: Thêm
 */
export declare class OriginatorId implements EntityId {
    entityType: EntityType;
    id: string;
    constructor(id: string);
}
