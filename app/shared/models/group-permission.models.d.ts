import { BaseData } from "@shared/models/base-data";
import { GroupPermissionId } from "@shared/models/id/group-permission-id";
import { TenantId } from "@shared/models/id/tenant-id";
import { EntityGroupId } from "@shared/models/id/entity-group-id";
import { RoleId } from "@shared/models/id/role-id";
import { HasVersion } from "@shared/models/entity.models";
/**
 * Create by HienDTk on 29/09/2023
 * model cua group permission
 */
export interface GroupPermissionModels extends BaseData<GroupPermissionId>, HasVersion {
    tenantId?: TenantId;
    userGroupId?: EntityGroupId;
    roleId?: RoleId;
    entityGroupId?: EntityGroupId;
    entityGroupType?: any;
    isPublic?: boolean;
}
