import { ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { EntityTableConfig, GroupActionDescriptor } from '@home/models/entity/entities-table-config.models';
import { TranslateService } from '@ngx-translate/core';
import { DatePipe, Location } from '@angular/common';
import { EntityAction } from '@home/models/entity/entity-component.models';
import { Customer } from '@app/shared/models/customer.model';
import { CustomerService } from '@app/core/http/customer.service';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { HomeDialogsService } from '@home/dialogs/home-dialogs.service';
import { CustomersTableConfigResolver } from "@home/pages/customer/customers-table-config.resolver";
import { MatDialog } from "@angular/material/dialog";
import { EntityGroupsService } from "@core/http/entity-groups.service";
import { TenantService } from "@core/http/tenant.service";
import { PageLink } from "@shared/models/page/page-link";
import { Observable } from "rxjs";
import { EntityGroupInfo } from "@shared/models/entity-group.models";
import { UserPermissionsService } from "@core/http/user-permissions.service";
export declare class BkavCustomersTableConfigResolver extends CustomersTableConfigResolver {
    protected userPermissionService: UserPermissionsService;
    protected customerService: CustomerService;
    protected homeDialogs: HomeDialogsService;
    protected translate: TranslateService;
    protected datePipe: DatePipe;
    protected router: Router;
    protected store: Store<AppState>;
    protected dialog: MatDialog;
    protected location: Location;
    protected entityGroupService: EntityGroupsService;
    protected tenantService: TenantService;
    customerId: string;
    protected customer: Customer;
    constructor(userPermissionService: UserPermissionsService, // Bkav ThieuNN: IOTT-3287
    customerService: CustomerService, homeDialogs: HomeDialogsService, translate: TranslateService, datePipe: DatePipe, router: Router, store: Store<AppState>, dialog: MatDialog, location: Location, entityGroupService: EntityGroupsService, tenantService: TenantService);
    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): EntityTableConfig<Customer, PageLink, Customer> | Observable<EntityTableConfig<Customer, PageLink, Customer>> | Promise<EntityTableConfig<Customer, PageLink, Customer>>;
    manageCustomerConfigure(): void;
    configureTableFunction(): void;
    setTableTitle(customer?: Customer): void;
    manageCustomerUsers($event: Event, customer: Customer): void;
    manageCustomerCustomers($event: Event, customer: Customer): void;
    manageCustomerAssets($event: Event, customer: Customer): void;
    manageCustomerDevices($event: Event, customer: Customer): void;
    manageCustomerDashboards($event: Event, customer: Customer): void;
    manageCustomerEdges($event: Event, customer: Customer): void;
    onCustomerAction(action: EntityAction<Customer>, config: EntityTableConfig<Customer>): boolean;
    updateColumns(include: boolean, updateData?: boolean): void;
    buildColumns(include: boolean): void;
    /**
     * Bkav HienDTk: dialog them moi customer(IOTT-205)
     */
    addCustomer(): Observable<Customer>;
    manageOwnerAndGroups($event: Event, customer: Customer): void;
    manageEntityViews($event: Event, customer: Customer): void;
    updateColumnTitleForOwnerName(include: boolean): void;
    /**
     * Bkav HienDTk: get group - IOTT-364
     */
    getGroup(): EntityGroupInfo;
    configureGroupActions(): Array<GroupActionDescriptor<Customer>>;
    manageOwner($event: MouseEvent, customers: Array<Customer>): void;
}
