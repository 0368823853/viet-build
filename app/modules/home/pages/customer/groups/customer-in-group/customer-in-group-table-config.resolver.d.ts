import { ActivatedRouteSnapshot, Router, RouterStateSnapshot } from "@angular/router";
import { EntityTableConfig } from "@home/models/entity/entities-table-config.models";
import { Customer, PageLink } from "@app/shared/public-api";
import { Observable } from "rxjs";
import { TranslateService } from "@ngx-translate/core";
import { DatePipe, Location } from "@angular/common";
import { EntityGroupInfo } from "@shared/models/entity-group.models";
import { CustomerGroupsService } from "@core/http/customer-groups.service";
import { CustomerService } from "@core/http/customer.service";
import { HomeDialogsService } from "@home/dialogs/home-dialogs.service";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { MatDialog } from "@angular/material/dialog";
import { EntityGroupsService } from "@core/http/entity-groups.service";
import { TenantService } from "@core/http/tenant.service";
import { BkavCustomersTableConfigResolver } from "@home/pages/customer/bkav-customers-table-config.resolver";
import { UserPermissionsService } from "@core/http/user-permissions.service";
export declare class CustomerInGroupTableConfigResolver extends BkavCustomersTableConfigResolver {
    protected customerService: CustomerService;
    protected homeDialogs: HomeDialogsService;
    protected translate: TranslateService;
    protected datePipe: DatePipe;
    protected router: Router;
    protected store: Store<AppState>;
    private customerGroupService;
    protected dialog: MatDialog;
    protected location: Location;
    protected entityGroupService: EntityGroupsService;
    protected tenantService: TenantService;
    groupId: string;
    private group;
    constructor(userPermissionService: UserPermissionsService, // Bkav ThieuNN: IOTT-3287
    customerService: CustomerService, homeDialogs: HomeDialogsService, translate: TranslateService, datePipe: DatePipe, router: Router, store: Store<AppState>, customerGroupService: CustomerGroupsService, dialog: MatDialog, // Bkav HienDTk: them dialog
    location: Location, entityGroupService: EntityGroupsService, tenantService: TenantService);
    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): EntityTableConfig<Customer, PageLink, Customer> | Observable<EntityTableConfig<Customer, PageLink, Customer>> | Promise<EntityTableConfig<Customer, PageLink, Customer>>;
    manageCustomerUsers($event: Event, customer: Customer): void;
    manageCustomerCustomers($event: Event, customer: Customer): void;
    manageCustomerAssets($event: Event, customer: Customer): void;
    manageCustomerDevices($event: Event, customer: Customer): void;
    manageCustomerDashboards($event: Event, customer: Customer): void;
    manageCustomerEdges($event: Event, customer: Customer): void;
    manageEntityViews($event: Event, customer: Customer): void;
    /**
     * Bkav HienDTk: get group - IOTT-364
     */
    getGroup(): EntityGroupInfo;
    buildColumns(include: boolean): void;
    configureTableFunction(): void;
}
