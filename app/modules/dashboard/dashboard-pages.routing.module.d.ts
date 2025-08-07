import { ActivatedRouteSnapshot, Resolve } from '@angular/router';
import { Dashboard } from '@app/shared/models/dashboard.models';
import { DashboardService } from '@core/http/dashboard.service';
import { DashboardUtilsService } from '@core/services/dashboard-utils.service';
import { UtilsService } from '@core/services/utils.service';
export declare class WidgetEditorDashboardResolver implements Resolve<Dashboard> {
    private dashboardService;
    private dashboardUtils;
    private utils;
    constructor(dashboardService: DashboardService, dashboardUtils: DashboardUtilsService, utils: UtilsService);
    resolve(route: ActivatedRouteSnapshot): Dashboard;
}
export declare class DashboardPagesRoutingModule {
}
