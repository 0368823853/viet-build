import { Resolve } from '@angular/router';
import { EntityTableConfig } from '@home/models/entity/entities-table-config.models';
import { OAuth2Client, OAuth2ClientInfo } from '@shared/models/oauth2.models';
import { TranslateService } from '@ngx-translate/core';
import { DatePipe } from '@angular/common';
import { OAuth2Service } from '@core/http/oauth2.service';
import { PageLink } from '@shared/models/page/page-link';
import { UserPermissionsService } from "@core/http/user-permissions.service";
export declare class ClientsTableConfigResolver implements Resolve<EntityTableConfig<OAuth2Client, PageLink, OAuth2ClientInfo>> {
    private translate;
    private datePipe;
    private userPermissionService;
    private oauth2Service;
    private readonly config;
    constructor(translate: TranslateService, datePipe: DatePipe, userPermissionService: UserPermissionsService, // Bkav NhatNT: IOTT-3463 : thêm
    oauth2Service: OAuth2Service);
    resolve(): EntityTableConfig<OAuth2Client, PageLink, OAuth2ClientInfo>;
}
