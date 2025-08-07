import { BaseData } from "@shared/models/base-data";
import { SolutionTemplateId } from "@shared/models/id/solution-template-id";
import { TenantId } from "@shared/models/id/tenant-id";
import { HasVersion } from "@shared/models/entity.models";
/**
 * Create by HoanNTh 31.10.2023
 * HoanNTh: models chua cac truong trung ten voi ben BE tra ve
 */
export interface SolutionTemplateModels extends BaseData<SolutionTemplateId>, HasVersion {
    tenantId?: TenantId;
    installInfo?: boolean;
}
