import { Router } from "@angular/router";
import { EntityGroupModels } from "@shared/models/entity-group.models";
import { CellActionDescriptor } from "@home/models/entity/entities-table-config.models";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { TranslateService } from "@ngx-translate/core";
import { DatePipe } from "@angular/common";
import { EntityGroupsService } from "@core/http/entity-groups.service";
import { MatDialog } from "@angular/material/dialog";
import { DialogService } from "@core/services/dialog.service";
import { DashboardGroupsTableConfigResolver } from "@home/pages/dashboard/dashboard-groups-table-config.resolver";
import { CustomerService } from "@core/http/customer.service";
import { BreakpointObserver } from "@angular/cdk/layout";
export declare class DashboardSharedTableConfigResolver extends DashboardGroupsTableConfigResolver {
    protected store: Store<AppState>;
    protected router: Router;
    protected translate: TranslateService;
    protected datePipe: DatePipe;
    protected entityGroupService: EntityGroupsService;
    protected dialog: MatDialog;
    protected dialogService: DialogService;
    protected customerService: CustomerService;
    protected breakpointObserver: BreakpointObserver;
    constructor(store: Store<AppState>, router: Router, translate: TranslateService, datePipe: DatePipe, entityGroupService: EntityGroupsService, dialog: MatDialog, dialogService: DialogService, customerService: CustomerService, breakpointObserver: BreakpointObserver);
    configureDeleteFunction(): void;
    configureFetchFunction(): void;
    configureTenantCellActions(actions: Array<CellActionDescriptor<EntityGroupModels>>): void;
}
