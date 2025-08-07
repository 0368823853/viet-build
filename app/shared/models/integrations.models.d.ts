import { BaseData, ExportableEntity } from "@shared/models/base-data";
import { IntegrationsId } from "@shared/models/id/integrations-id";
import { TenantId } from "@shared/models/id/tenant-id";
import { SolutionTemplateId } from "@shared/models/id/solution-template-id";
import { HasVersion } from "@shared/models/entity.models";
/**
 * HienDTk: models chua cac truong trung ten voi ben BE tra ve
 */
export interface IntegrationsModels extends AbstractIntegrationsModels, ExportableEntity<IntegrationsId> {
    status: SuccessIntegrations;
    stats: [];
}
export interface IntegrationsInfo extends AbstractIntegrationsModels {
    routingKey: string;
    secret: string;
    additionalInfo?: any;
    externalId?: IntegrationsId;
    defaultConverterId: converterId;
    downlinkConverterId: converterId;
    configuration: any;
    solutionId?: SolutionTemplateId;
}
export interface AbstractIntegrationsModels extends BaseData<IntegrationsId>, HasVersion {
    tenantId?: TenantId;
    type: string;
    debugMode: boolean;
    enabled: boolean;
    remote?: boolean;
    allowCreateDevicesOrAssets: boolean;
    name: string;
    edgeTemplate: boolean;
}
export interface SuccessIntegrations {
    success: boolean;
}
export interface integrationType {
    name: string;
    description: string;
}
interface converterId {
    id: string;
    entityType: string;
}
export {};
