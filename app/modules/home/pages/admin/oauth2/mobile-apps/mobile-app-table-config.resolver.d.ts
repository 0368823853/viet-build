import { ActivatedRouteSnapshot, Resolve } from '@angular/router';
import { EntityTableConfig } from '@home/models/entity/entities-table-config.models';
import { MobileAppInfo } from '@shared/models/oauth2.models';
import { TranslateService } from '@ngx-translate/core';
import { DatePipe } from '@angular/common';
import { MobileAppService } from '@core/http/mobile-app.service';
export declare class MobileAppTableConfigResolver implements Resolve<EntityTableConfig<MobileAppInfo>> {
    private translate;
    private datePipe;
    private mobileAppService;
    private readonly config;
    constructor(translate: TranslateService, datePipe: DatePipe, mobileAppService: MobileAppService);
    resolve(route: ActivatedRouteSnapshot): EntityTableConfig<MobileAppInfo>;
    private toggleEnableOAuth;
    private appSecretText;
}
