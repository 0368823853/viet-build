import { OnDestroy, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { DashboardService } from '@app/core/public-api';
import { Dashboard } from '@app/shared/public-api';
import { TranslateService } from '@ngx-translate/core';
/**
 * Created by TienPVd on 06/06/2025
 * BKAV_FE_19, IOTT-3071: [White label - custom menu] FE Get end-user Custom Menu configuration
 */
export declare class IframeViewComponent implements OnInit, OnDestroy {
    private route;
    private sanitizer;
    private dashboardService;
    private translate;
    stateId: string | null;
    sanitizedUrl: SafeResourceUrl | null;
    dashboard: Dashboard | null;
    hideDashboardToolbar: boolean | null;
    errorMessage: string | null;
    private subscriptions;
    constructor(route: ActivatedRoute, sanitizer: DomSanitizer, dashboardService: DashboardService, translate: TranslateService);
    ngOnInit(): void;
    private loadDashboard;
    ngOnDestroy(): void;
}
