import { EntityTableConfig } from '@home/models/entity/entities-table-config.models';
import { NotificationTarget } from '@shared/models/notification.models';
import { NotificationService } from '@core/http/notification.service';
import { TranslateService } from '@ngx-translate/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRouteSnapshot, Resolve } from '@angular/router';
import { DatePipe } from '@angular/common';
export declare class RecipientTableConfigResolver implements Resolve<EntityTableConfig<NotificationTarget>> {
    private notificationService;
    private translate;
    private dialog;
    private datePipe;
    private readonly config;
    constructor(notificationService: NotificationService, translate: TranslateService, dialog: MatDialog, datePipe: DatePipe);
    resolve(route: ActivatedRouteSnapshot): EntityTableConfig<NotificationTarget>;
    private configureCellActions;
    private editTarget;
    private onTargetAction;
}
