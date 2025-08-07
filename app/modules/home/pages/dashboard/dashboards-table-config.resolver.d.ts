import { ActivatedRouteSnapshot, Resolve, Router } from '@angular/router';
import { CellActionDescriptor, EntityTableColumn, EntityTableConfig, GroupActionDescriptor, HeaderActionDescriptor } from '@home/models/entity/entities-table-config.models';
import { TranslateService } from '@ngx-translate/core';
import { DatePipe } from '@angular/common';
import { EntityAction } from '@home/models/entity/entity-component.models';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { CustomerService } from '@core/http/customer.service';
import { Customer } from '@app/shared/models/customer.model';
import { MatDialog } from '@angular/material/dialog';
import { DialogService } from '@core/services/dialog.service';
import { Dashboard, DashboardInfo, DashboardSetup } from '@app/shared/models/dashboard.models';
import { DashboardService } from '@app/core/http/dashboard.service';
import { ManageDashboardCustomersActionType } from './manage-dashboard-customers-dialog.component';
import { ImportExportService } from '@shared/import-export/import-export.service';
import { EdgeService } from '@core/http/edge.service';
import { HomeDialogsService } from '@home/dialogs/home-dialogs.service';
import { EntityGroupsService } from "@core/http/entity-groups.service";
import { EntityGroupInfo } from "@shared/models/entity-group.models";
import { BreakpointObserver } from "@angular/cdk/layout";
import { UtilsService } from "@core/services/utils.service";
export declare class DashboardsTableConfigResolver implements Resolve<EntityTableConfig<DashboardInfo | Dashboard>> {
    protected store: Store<AppState>;
    protected dashboardService: DashboardService;
    protected customerService: CustomerService;
    protected edgeService: EdgeService;
    protected dialogService: DialogService;
    protected homeDialogs: HomeDialogsService;
    protected importExport: ImportExportService;
    protected translate: TranslateService;
    protected entityGroupService: EntityGroupsService;
    protected datePipe: DatePipe;
    protected router: Router;
    protected dialog: MatDialog;
    protected breakpointObserver: BreakpointObserver;
    protected utils: UtilsService;
    protected readonly config: EntityTableConfig<DashboardInfo | Dashboard>;
    protected solutionId: string;
    protected customer: Customer;
    constructor(store: Store<AppState>, dashboardService: DashboardService, customerService: CustomerService, edgeService: EdgeService, dialogService: DialogService, homeDialogs: HomeDialogsService, importExport: ImportExportService, translate: TranslateService, entityGroupService: EntityGroupsService, datePipe: DatePipe, router: Router, dialog: MatDialog, breakpointObserver: BreakpointObserver, utils: UtilsService);
    resolve(route: ActivatedRouteSnapshot): Observable<EntityTableConfig<DashboardInfo | Dashboard>>;
    configureColumns(dashboardScope: string): Array<EntityTableColumn<DashboardInfo>>;
    configureEntityFunctions(dashboardScope: string): void;
    configureCellActions(dashboardScope: string): Array<CellActionDescriptor<DashboardInfo>>;
    configureGroupActions(dashboardScope: string): Array<GroupActionDescriptor<DashboardInfo>>;
    configureAddActions(dashboardScope: string): Array<HeaderActionDescriptor>;
    openDashboard($event: Event, dashboard: DashboardInfo): void;
    importDashboard(_$event: Event): void;
    private editMissingAliases;
    exportDashboard($event: Event, dashboard: DashboardInfo): void;
    addDashboardsToCustomer($event: Event): void;
    makePublic($event: Event, dashboard: DashboardInfo): void;
    makePrivate($event: Event, dashboard: DashboardInfo): void;
    manageAssignedCustomers($event: Event, dashboard: DashboardInfo): void;
    assignDashboardsToCustomers($event: Event, dashboardIds: Array<string>): void;
    unassignDashboardsFromCustomers($event: Event, dashboardIds: Array<string>): void;
    showManageAssignedCustomersDialog($event: Event, dashboardIds: Array<string>, actionType: ManageDashboardCustomersActionType, assignedCustomersIds?: Array<string>): void;
    unassignFromCustomer($event: Event, dashboard: DashboardInfo, customerId: string): void;
    unassignDashboardsFromCustomer($event: Event, dashboardIds: Array<string>, customerId: string): void;
    onDashboardAction(action: EntityAction<DashboardInfo>): boolean;
    addDashboardsToEdge($event: Event): void;
    unassignFromEdge($event: Event, dashboard: DashboardInfo): void;
    unassignDashboardsFromEdge($event: Event, dashboards: Array<DashboardInfo>): void;
    saveAndAssignDashboard(dashboard: DashboardSetup): Observable<Dashboard>;
    configureTenantCellActions(dashboardScope: string, actions: Array<CellActionDescriptor<DashboardInfo>>): void;
    configureCustomerCellActions(dashboardScope: string, actions: Array<CellActionDescriptor<DashboardInfo>>): void;
    configureEdgeCellActions(dashboardScope: string, actions: Array<CellActionDescriptor<DashboardInfo>>): void;
    /**
     * Bkav HienDTk: dialog add dashboard (IOTT-283)
     */
    addDashboard(): Observable<DashboardInfo | Dashboard>;
    /**
     * Bkav HienDTk: get group IOTT-364
     */
    getGroup(): EntityGroupInfo;
}
