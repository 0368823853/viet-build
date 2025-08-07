import { CustomerId } from '@shared/models/id/customer-id';
import { ContactBased } from '@shared/models/contact-based.model';
import { TenantId } from './id/tenant-id';
import { ExportableEntity } from '@shared/models/base-data';
import { HasTenantId, HasVersion } from '@shared/models/entity.models';
import { EntityGroupInfo } from "@shared/models/entity-group.models";
import { HasGroup } from "@shared/models/id/has-group";
export interface Customer extends ContactBased<CustomerId>, HasTenantId, HasVersion, ExportableEntity<CustomerId>, HasGroup {
    tenantId: TenantId;
    title: string;
    additionalInfo?: any;
    groups?: Array<EntityGroupInfo>;
    parentCustomerId?: CustomerId;
    ownerName?: string;
}
export interface ShortCustomerInfo {
    customerId: CustomerId;
    title: string;
    public: boolean;
}
