import { ActivatedRouteSnapshot, Resolve, Routes } from '@angular/router';
import { DashboardPageComponent } from '@home/components/dashboard-page/dashboard-page.component';
import { BreadCrumbLabelFunction } from '@shared/components/breadcrumb';
import { Observable } from 'rxjs';
import { Dashboard } from '@app/shared/models/dashboard.models';
import { DashboardService } from '@core/http/dashboard.service';
import { DashboardUtilsService } from '@core/services/dashboard-utils.service';
import { UserSettingsService } from '@core/http/user-settings.service';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
export declare class DashboardResolver implements Resolve<Dashboard> {
    private store;
    private dashboardService;
    private userSettingService;
    private dashboardUtils;
    constructor(store: Store<AppState>, dashboardService: DashboardService, userSettingService: UserSettingsService, dashboardUtils: DashboardUtilsService);
    resolve(route: ActivatedRouteSnapshot): Observable<Dashboard>;
}
export declare const dashboardBreadcumbLabelFunction: BreadCrumbLabelFunction<DashboardPageComponent>;
export declare const bkavDashboardsRoutes: Routes;
export declare class BkavDashboardRoutingModule {
}
