import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from '@angular/router';
import { SchedulerEventWithCustomerInfo } from '@app/shared/models/scheduler-event.models';
import { EntityTableConfig } from '../../models/entity/entities-table-config.models';
import { PageLink } from '@app/shared/public-api';
import { Observable } from 'rxjs';
import { SchedulerEventService } from '@app/core/http/scheduler-event.service';
import { TranslateService } from '@ngx-translate/core';
import { MatDialog } from '@angular/material/dialog';
import { DatePipe } from '@angular/common';
/**
 * Created by TienPVd on 02/07/2025
 * BKAV_FE_24, IOTT-3301: Component routing chính cho Scheduler
 */
export declare class SchedulerTableConfigResolver implements Resolve<EntityTableConfig<SchedulerEventWithCustomerInfo>> {
    private schedulerEventService;
    private translate;
    private dialog;
    private datePipe;
    private readonly config;
    constructor(schedulerEventService: SchedulerEventService, translate: TranslateService, dialog: MatDialog, datePipe: DatePipe);
    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): EntityTableConfig<SchedulerEventWithCustomerInfo, PageLink, SchedulerEventWithCustomerInfo> | Observable<EntityTableConfig<SchedulerEventWithCustomerInfo, PageLink, SchedulerEventWithCustomerInfo>> | Promise<EntityTableConfig<SchedulerEventWithCustomerInfo, PageLink, SchedulerEventWithCustomerInfo>>;
    private configureAddActions;
    private configureCellActions;
    private configureColumns;
    private toggleEnableMode;
    private saveSchedulerEvent;
}
