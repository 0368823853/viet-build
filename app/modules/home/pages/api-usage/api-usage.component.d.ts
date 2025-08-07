import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { PageComponent } from '@shared/components/page.component';
import { Dashboard } from '@shared/models/dashboard.models';
import { ActivatedRoute } from '@angular/router';
export declare class ApiUsageComponent extends PageComponent {
    protected store: Store<AppState>;
    private route;
    apiUsageDashboard: Dashboard;
    constructor(store: Store<AppState>, route: ActivatedRoute);
}
