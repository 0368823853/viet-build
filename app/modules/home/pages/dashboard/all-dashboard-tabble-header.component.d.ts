import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { EntityTableHeaderComponent } from "@home/components/entity/entity-table-header.component";
import { Dashboard } from "@shared/models/dashboard.models";
import { BkavDashboardsTableConfigResolver } from "@home/pages/dashboard/bkav-dashboards-table-config.resolver";
export declare class AllDashboardTabbleHeaderComponent extends EntityTableHeaderComponent<Dashboard> {
    protected store: Store<AppState>;
    private resolver;
    constructor(store: Store<AppState>, resolver: BkavDashboardsTableConfigResolver);
    includeCustomerChange(include: boolean): void;
}
