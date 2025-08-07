import { BaseData, ExportableEntity } from "@shared/models/base-data";
import { TenantId } from "@shared/models/id/tenant-id";
import { EntityGroupId } from "@shared/models/id/entity-group-id";
import { EntityType } from "@shared/models/entity-type.models";
import { EntityId } from "@shared/models/id/entity-id";
import { HasGroup } from "@shared/models/id/has-group";
import { SolutionTemplateId } from "@shared/models/id/solution-template-id";
import { HasVersion } from "@shared/models/entity.models";
export interface EntityGroupModels extends BaseData<EntityGroupId>, ExportableEntity<EntityGroupId>, HasVersion {
    tenantId?: TenantId;
    additionalInfo?: any;
    groupAll?: boolean;
    type?: string;
    ownerId?: any;
    solutionId?: SolutionTemplateId;
}
export interface EntityGroupInfo extends BaseData<EntityGroupId>, HasVersion {
    id: EntityGroupId;
}
export interface shareEntityGroup {
    userGroupId: any;
    allUserGroup: boolean;
    roleIds: Array<BaseData<EntityId>>;
    ownerId: any;
    readElseWrite: boolean;
}
export declare function isPublicDashboardGroup(entityGroup: EntityGroupModels): boolean;
export declare function getGroupName(entity: HasGroup, type: EntityType): string;
export declare enum entityGroupType {
    DEVICE = "Device",
    DASHBOARD = "Dashboard",
    CUSTOMER = "Customer",
    USER = "User"
}
