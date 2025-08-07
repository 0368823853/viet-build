import { ActivatedRouteSnapshot, Resolve } from '@angular/router';
import { EntityTableConfig } from '@home/models/entity/entities-table-config.models';
import { DomainInfo } from '@shared/models/oauth2.models';
import { UtilsService } from '@core/services/utils.service';
import { TranslateService } from '@ngx-translate/core';
import { DatePipe } from '@angular/common';
import { DomainService } from '@app/core/http/domain.service';
import { UserPermissionsService } from "@core/http/user-permissions.service";
export declare class DomainTableConfigResolver implements Resolve<EntityTableConfig<DomainInfo>> {
    private translate;
    private datePipe;
    private utilsService;
    private userPermissionService;
    private domainService;
    private readonly config;
    constructor(translate: TranslateService, datePipe: DatePipe, utilsService: UtilsService, userPermissionService: UserPermissionsService, // Bkav NhatNT: IOTT-3464 : thêm
    domainService: DomainService);
    resolve(route: ActivatedRouteSnapshot): EntityTableConfig<DomainInfo>;
    private toggleEnableOAuth;
    private togglePropagateToEdge;
}
