import { BaseData } from "@shared/models/base-data";
import { SchedulerEventId } from "@shared/models/id/scheduler-event-id";
import { TenantId } from "@shared/models/id/tenant-id";
import { CustomerId } from "@shared/models/id/customer-id";
import { TimeUnit } from "@shared/models/time/time.models";
import { HasTenantId, HasVersion } from "@shared/models/entity.models";
import { OriginatorId } from './id/originator-id';
/**
 * Bkav MinhNTn: model cua entity scheduler event
 */
export interface SchedulerEventWithCustomerInfo extends SchedulerEvent {
    customerTitle: string;
    customerIsPublic: boolean;
}
export interface SchedulerEvent extends BaseData<SchedulerEventId>, HasVersion, HasTenantId {
    customerId: CustomerId;
    originatorId?: OriginatorId;
    name: string;
    type: SchedulerEventType;
    enabled: boolean;
    configuration: any;
    ownerId?: TenantId | CustomerId;
    additionalInfo?: any;
    schedule?: Schedule;
}
export declare enum SchedulerEventType {
    generateReport = "generateReport",
    updateAttributes = "updateAttributes",
    sendRpcRequest = "sendRpcRequest",
    updateFirmware = "updateFirmware",
    updateSoftware = "updateSoftware",
    customType = "customType"
}
export declare enum TargetType {
    SINGLE_ENTITY = "SINGLE_ENTITY",
    GROUP_ENTITIES = "GROUP_ENTITIES",
    ENTITIES_GROUP_OWNER = "ENTITIES_GROUP_OWNER"
}
export declare enum ReportType {
    PDF = "PFD",
    JPEG = "JPEG",
    PNG = "PNG"
}
export declare enum RepeatType {
    DAILY = "DAILY",
    EVERY_N_DAYS = "EVERY_N_DAYS",
    WEEKLY = "WEEKLY",
    EVERY_N_WEEKS = "EVERY_N_WEEKS",
    MONTHLY = "MONTHLY",
    YEARLY = "YEARLY",
    TIMER = "TIMER"
}
export interface Schedule {
    timezone: string;
    startTime: number;
    repeat?: Repeat;
}
export interface Repeat {
    type: string;
    days: number;
    repeatOn: number[];
    weeks: number;
    repeatInterval: number;
    timeUnit: TimeUnit;
    endsOn: number;
}
