import { BaseData, ExportableEntity } from "@shared/models/base-data";
import { ConvertersId } from "./id/converters_id";
import { TenantId } from "@shared/models/id/tenant-id";
/**
 * HoanNTh: model chua cac truong trung ten voi ben BE tra ve
 */
export interface OwnerInfo extends BaseData<ConvertersId>, ExportableEntity<ConvertersId> {
    tenantId?: TenantId;
    entity_type: string;
}
