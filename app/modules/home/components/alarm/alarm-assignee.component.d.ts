import { EventEmitter, ViewContainerRef } from '@angular/core';
import { UtilsService } from '@core/services/utils.service';
import { AlarmAssignee, AlarmInfo } from '@shared/models/alarm.models';
import { Overlay } from '@angular/cdk/overlay';
import { TranslateService } from '@ngx-translate/core';
export declare class AlarmAssigneeComponent {
    private utilsService;
    private overlay;
    private viewContainerRef;
    private translateService;
    alarm: AlarmInfo;
    allowAssign: boolean;
    alarmReassigned: EventEmitter<boolean>;
    userAssigned: boolean;
    constructor(utilsService: UtilsService, overlay: Overlay, viewContainerRef: ViewContainerRef, translateService: TranslateService);
    getAssignee(): any;
    getUserInitials(alarmAssignee: AlarmAssignee): string;
    getAvatarBgColor(entity: AlarmAssignee): string;
    openAlarmAssigneePanel($event: Event, alarm: AlarmInfo): void;
}
