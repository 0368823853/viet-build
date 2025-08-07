import { BaseData } from './base-data';
import { UserId } from './id/user-id';
import { CustomerId } from './id/customer-id';
import { Authority } from './authority.enum';
import { TenantId } from './id/tenant-id';
import { HasTenantId } from '@shared/models/entity.models';
import { EntityId } from "@shared/models/id/entity-id";
import { EntityGroupInfo } from "@shared/models/entity-group.models";
import { HasGroup } from "@shared/models/id/has-group";
export interface User extends BaseData<UserId>, HasTenantId, HasGroup {
    tenantId: TenantId;
    customerId: CustomerId;
    email: string;
    phone: string;
    authority: Authority;
    firstName: string;
    lastName: string;
    additionalInfo: any;
    ownerName?: string;
    ownerId?: EntityId;
    groups?: Array<EntityGroupInfo>;
}
export declare enum ActivationMethod {
    DISPLAY_ACTIVATION_LINK = "DISPLAY_ACTIVATION_LINK",
    SEND_ACTIVATION_MAIL = "SEND_ACTIVATION_MAIL"
}
export declare const activationMethodTranslations: Map<ActivationMethod, string>;
export interface ActivationLinkInfo {
    value: string;
    ttlMs: number;
}
export interface AuthUser {
    sub: string;
    scopes: string[];
    userId: string;
    firstName: string;
    lastName: string;
    enabled: boolean;
    tenantId: string;
    customerId: string;
    isPublic: boolean;
    authority: Authority;
}
export interface UserEmailInfo {
    id: UserId;
    email: string;
    firstName: string;
    lastName: string;
}
/**
 * Bkav HienDTk: them attibute - IOTT-753
 */
export interface AdditionalInfo {
    attributes: Attribute;
}
export interface Attribute {
    Account: string;
}
