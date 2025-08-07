import { BaseData } from "@shared/models/base-data";
import { TenantId } from "@shared/models/id/tenant-id";
import { CustomerId } from "@shared/models/id/customer-id";
import { OwnerInfoId } from "@shared/models/id/owner-info-id";
import { RoleId } from "@shared/models/id/role-id";
import { EntityGroupId } from "@shared/models/id/entity-group-id";
import { SolutionTemplateId } from "@shared/models/id/solution-template-id";
import { HasVersion } from "@shared/models/entity.models";
import { GroupPermissionModels } from './group-permission.models';
import { EntityId } from './public-api';
/**
 * Create by HienDTk on 22/12/2023
 */
export interface RolesModels extends BaseData<RoleId>, HasVersion {
    tenantId?: TenantId;
    customerId?: CustomerId;
    type: string;
    name: string;
    additionalInfo?: any;
    ownerId?: OwnerInfoId;
    permissions: any;
    solutionId?: SolutionTemplateId;
}
export declare enum RoleType {
    GENERIC = "Generic",
    GROUP = "Group"
}
export declare enum RoleTypeUpperCase {
    GENERIC = "GENERIC",
    GROUP = "GROUP"
}
export interface PermissionInfo extends RolesModels {
    userGroupName: string;
    userGroupOwnerName: string;
    role: RolesModels;
    name: string;
}
export interface PermissionModel {
    id?: UserGroupOwner;
    entityGroupId: EntityGroupId;
    entityGroupType: string;
    role: RoleDetail;
    userGroupOwnerId?: UserGroupOwner;
    entityGroupOwnerId?: string;
    userGroupId?: EntityGroupId;
    roleId: UserGroupOwner;
}
export interface UserGroupOwner {
    entityType: string;
    id: string;
}
export interface RoleDetail {
    type: string;
    id: UserGroupOwner;
}
/**
 * Bkav HienDTk: them
 */
export interface Permission extends PermissionInfo {
    roleId: UserGroupOwner;
    userGroupId: UserGroupOwner;
    userGroupOwnerId: UserGroupOwner;
    userGroupOwnerName: string;
    userGroupName: string;
}
export declare enum ResourcePermission {
    ALL = "ALL",
    API_USAGE_STATE = "API_USAGE_STATE",
    ALARM = "ALARM",
    ASSET = "ASSET",
    ASSET_GROUP = "ASSET_GROUP",
    ASSET_PROFILE = "ASSET_PROFILE",
    AUDIT_LOG = "AUDIT_LOG",
    BLOB_ENTITY = "BLOB_ENTITY",
    CONVERTER = "CONVERTER",
    CUSTOMER = "CUSTOMER",
    CUSTOMER_GROUP = "CUSTOMER_GROUP",
    DASHBOARD = "DASHBOARD",
    DASHBOARD_GROUP = "DASHBOARD_GROUP",
    DEVICE = "DEVICE",
    DEVICE_GROUP = "DEVICE_GROUP",
    DEVICE_PROFILE = "DEVICE_PROFILE",
    EDGE = "EDGE",
    EDGE_GROUP = "EDGE_GROUP",
    ENTITY_VIEW = "ENTITY_VIEW",
    ENTITY_VIEW_GROUP = "ENTITY_VIEW_GROUP",
    GROUP_PERMISSION = "GROUP_PERMISSION",
    INTEGRATION = "INTEGRATION",
    NOTIFICATION = "NOTIFICATION",
    OTA_PACKAGE = "OTA_PACKAGE",
    PROFILE = "PROFILE",
    QUEUE = "QUEUE",
    TB_RESOURCE = "TB_RESOURCE",
    ROLE = "ROLE",
    RULE_CHAIN = "RULE_CHAIN",
    SCHEDULER_EVENT = "SCHEDULER_EVENT",
    TENANT = "TENANT",
    USER = "USER",
    USER_GROUP = "USER_GROUP",
    VERSION_CONTROL = "VERSION_CONTROL",
    WHITE_LABELING = "WHITE_LABELING",
    WIDGET_TYPE = "WIDGET_TYPE",
    WIDGETS_BUNDLE = "WIDGETS_BUNDLE",
    OAUTH2_CLIENT = "OAUTH2_CLIENT",
    DOMAIN = "DOMAIN"
}
export declare const ResourcePermissionTranslationMap: Map<string, string>;
export declare enum OperationPermission {
    ALL = "ALL",
    CREATE = "CREATE",
    READ = "READ",
    WRITE = "WRITE",
    DELETE = "DELETE",
    ASSIGN_TO_CUSTOMER = "ASSIGN_TO_CUSTOMER",
    UNASSIGN_FROM_CUSTOMER = "UNASSIGN_FROM_CUSTOMER",
    RPC_CALL = "RPC_CALL",
    READ_CREDENTIALS = "READ_CREDENTIALS",
    WRITE_CREDENTIALS = "WRITE_CREDENTIALS",
    READ_ATTRIBUTES = "READ_ATTRIBUTES",
    WRITE_ATTRIBUTES = "WRITE_ATTRIBUTES",
    READ_TELEMETRY = "READ_TELEMETRY",
    WRITE_TELEMETRY = "WRITE_TELEMETRY",
    CLAIM_DEVICES = "CLAIM_DEVICES",
    ASSIGN_TO_TENANT = "ASSIGN_TO_TENANT",
    ADD_TO_GROUP = "ADD_TO_GROUP",
    CHANGE_OWNER = "CHANGE_OWNER",
    IMPERSONATE = "IMPERSONATE",
    REMOVE_FROM_GROUP = "REMOVE_FROM_GROUP",
    SHARE_GROUP = "SHARE_GROUP"
}
export declare const OperationPermissionTranslationMap: Map<string, string>;
export interface GroupPermissionInfo extends GroupPermissionModels {
    role: RolesModels;
    entityGroupName?: string;
    entityGroupOwnerId?: EntityId;
    entityGroupOwnerName?: string;
    userGroupName?: string;
    userGroupOwnerName?: string;
    readOnly?: boolean;
}
