import { EntityTableColumn } from "@home/models/entity/entities-table-config.models";
import { BkavDashboardsTableConfigResolver } from "@home/pages/dashboard/bkav-dashboards-table-config.resolver";
import { DashboardInfo } from "@shared/models/dashboard.models";
export declare class DashboardInGroupsTableConfigResolver extends BkavDashboardsTableConfigResolver {
    configureEntityFunctions(dashboardScope: string): void;
    configureColumns(dashboardScope: string): Array<EntityTableColumn<DashboardInfo>>;
    setHeaderComponent(): void;
}
