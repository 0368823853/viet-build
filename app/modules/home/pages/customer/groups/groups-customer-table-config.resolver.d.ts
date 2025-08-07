import { ActivatedRouteSnapshot, Resolve, Router, RouterStateSnapshot } from "@angular/router";
import { EntityTableConfig } from "@home/models/entity/entities-table-config.models";
import { Customer, PageLink } from "@app/shared/public-api";
import { Observable } from "rxjs";
import { TranslateService } from "@ngx-translate/core";
import { DatePipe } from "@angular/common";
import { EntityGroupModels } from "@shared/models/entity-group.models";
import { CustomerGroupsService } from "@core/http/customer-groups.service";
import { EntityAction } from "@home/models/entity/entity-component.models";
import { MatDialog } from "@angular/material/dialog";
import { EntityGroupsService } from "@core/http/entity-groups.service";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { CustomerService } from "@core/http/customer.service";
import { BreakpointObserver } from "@angular/cdk/layout";
export declare class GroupsCustomerTableConfigResolver implements Resolve<EntityTableConfig<EntityGroupModels>> {
    protected store: Store<AppState>;
    private translate;
    private datePipe;
    private customerGroupService;
    private entityGroupService;
    private router;
    private dialog;
    private customerService;
    private breakpointObserver;
    private readonly config;
    customer: Customer;
    constructor(store: Store<AppState>, translate: TranslateService, datePipe: DatePipe, customerGroupService: CustomerGroupsService, entityGroupService: EntityGroupsService, router: Router, dialog: MatDialog, customerService: CustomerService, breakpointObserver: BreakpointObserver);
    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): EntityTableConfig<EntityGroupModels, PageLink, EntityGroupModels> | Observable<EntityTableConfig<EntityGroupModels, PageLink, EntityGroupModels>> | Promise<EntityTableConfig<EntityGroupModels, PageLink, EntityGroupModels>>;
    /**
     * Bkav HienDTk: dialog add group customer (IOTT-213)
     */
    addGroupCustomer(): Observable<EntityGroupModels>;
    openGroup($event: Event, entity: EntityGroupModels): void;
    onCustomerGroupAction(action: EntityAction<EntityGroupModels>): boolean;
    /**
     * Bkav HienDTk: click share entity group (IOTT-236)
     * @param $event
     * @param entity
     */
    shareEntityGroup($event: any, entity: EntityGroupModels): Observable<EntityGroupModels>;
}
