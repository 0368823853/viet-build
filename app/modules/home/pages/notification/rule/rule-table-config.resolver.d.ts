import { EntityTableConfig } from '@home/models/entity/entities-table-config.models';
import { NotificationRule } from '@shared/models/notification.models';
import { NotificationService } from '@core/http/notification.service';
import { TranslateService } from '@ngx-translate/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRouteSnapshot, Resolve } from '@angular/router';
import { DatePipe } from '@angular/common';
export declare class RuleTableConfigResolver implements Resolve<EntityTableConfig<NotificationRule>> {
    private notificationService;
    private translate;
    private dialog;
    private datePipe;
    private readonly config;
    constructor(notificationService: NotificationService, translate: TranslateService, dialog: MatDialog, datePipe: DatePipe);
    resolve(route: ActivatedRouteSnapshot): EntityTableConfig<NotificationRule>;
    private configureCellActions;
    private editRule;
    private onTargetAction;
    private toggleEnableMode;
}
