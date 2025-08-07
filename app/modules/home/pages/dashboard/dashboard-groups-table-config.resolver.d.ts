import { ActivatedRouteSnapshot, Resolve, Router } from "@angular/router";
import { Observable } from "rxjs";
import { EntityGroupModels } from "@shared/models/entity-group.models";
import { CellActionDescriptor, EntityTableConfig } from "@home/models/entity/entities-table-config.models";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { TranslateService } from "@ngx-translate/core";
import { DatePipe } from "@angular/common";
import { EntityGroupsService } from "@core/http/entity-groups.service";
import { MatDialog } from "@angular/material/dialog";
import { DialogService } from "@core/services/dialog.service";
import { CustomerService } from "@core/http/customer.service";
import { EntityAction } from "@home/models/entity/entity-component.models";
import { Customer } from "@shared/models/customer.model";
import { BreakpointObserver } from "@angular/cdk/layout";
export declare class DashboardGroupsTableConfigResolver implements Resolve<EntityTableConfig<EntityGroupModels>> {
    protected store: Store<AppState>;
    protected router: Router;
    protected translate: TranslateService;
    protected datePipe: DatePipe;
    protected entityGroupService: EntityGroupsService;
    protected dialog: MatDialog;
    protected dialogService: DialogService;
    protected customerService: CustomerService;
    protected breakpointObserver: BreakpointObserver;
    protected readonly config: EntityTableConfig<EntityGroupModels>;
    customer: Customer;
    constructor(store: Store<AppState>, router: Router, translate: TranslateService, datePipe: DatePipe, entityGroupService: EntityGroupsService, dialog: MatDialog, dialogService: DialogService, customerService: CustomerService, breakpointObserver: BreakpointObserver);
    resolve(route: ActivatedRouteSnapshot): Observable<EntityTableConfig<EntityGroupModels>>;
    openGroup($event: Event, entity: EntityGroupModels): void;
    configureTenantCellActions(actions: Array<CellActionDescriptor<EntityGroupModels>>): void;
    makePublic($event: Event, entityGroup: EntityGroupModels): void;
    makePrivate($event: Event, entityGroup: EntityGroupModels): void;
    /**
     * Bkav HienDTk: dialog add group device
     */
    addGroupDashboard(): Observable<EntityGroupModels>;
    /**
     * Bkav HienDTk: click share entity group
     * @param $event
     * @param entity
     */
    shareEntityGroup($event: any, entity: EntityGroupModels): Observable<EntityGroupModels>;
    configureColumn(): void;
    configureFetchFunction(customerId?: string): void;
    configureDeleteFunction(): void;
    onDashboardAction(action: EntityAction<EntityGroupModels>): boolean;
}
