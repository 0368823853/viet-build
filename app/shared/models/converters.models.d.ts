import { BaseData, ExportableEntity } from "@shared/models/base-data";
import { ConvertersId } from "./id/converters_id";
import { TenantId } from "@shared/models/id/tenant-id";
import { ScriptLanguage } from "@shared/models/rule-node.models";
import { SolutionTemplateId } from "@shared/models/id/solution-template-id";
import { HasVersion } from "@shared/models/entity.models";
/**
 * HoanNTh: model chua cac truong trung ten voi ben BE tra ve
 */
export interface ConvertersModels extends BaseData<ConvertersId>, ExportableEntity<ConvertersId>, HasVersion {
    tenantId?: TenantId;
    name: string;
    type: string;
    debugMode: boolean;
    configuration: ConvertersConfiguration;
    edgeTemplate: boolean;
    additionalInfo: AdditionalInfo;
    solutionId?: SolutionTemplateId;
}
export interface ConvertersConfiguration {
    scriptLang?: ScriptLanguage;
    decoder?: string;
    tbelDecoder?: string;
    encoder?: string;
    tbelEncoder?: string;
}
export declare enum ConverterType {
    UPLINK = "Uplink",
    DOWNLINK = "Downlink"
}
export interface AdditionalInfo {
    description?: string;
}
