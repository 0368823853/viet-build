import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { EntityTableConfig, GroupActionDescriptor } from '@home/models/entity/entities-table-config.models';
import { AuthUser, User } from '@shared/models/user.model';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { UsersTableConfigResolver } from "@home/pages/user/users-table-config.resolver";
import { AppState } from "@core/core.state";
import { UserService } from "@core/http/user.service";
import { AuthService } from "@core/auth/auth.service";
import { TenantService } from "@core/http/tenant.service";
import { CustomerService } from "@core/http/customer.service";
import { TranslateService } from "@ngx-translate/core";
import { DatePipe, Location } from "@angular/common";
import { MatDialog } from "@angular/material/dialog";
import { EntityGroupsService } from "@core/http/entity-groups.service";
import { EntityAction } from "@home/models/entity/entity-component.models";
import { EntityGroupInfo } from "@shared/models/entity-group.models";
import { Customer } from "@shared/models/customer.model";
import { AttributeService } from "@core/http/attribute.service";
import { AuthState } from "@core/auth/auth.models";
import { UserPermissionsService } from "@core/http/user-permissions.service";
/**
 * Bkav PhucDVb:
 */
export declare class BkavUsersTableConfigResolver extends UsersTableConfigResolver {
    protected store: Store<AppState>;
    protected userService: UserService;
    protected authService: AuthService;
    protected tenantService: TenantService;
    protected customerService: CustomerService;
    protected translate: TranslateService;
    protected datePipe: DatePipe;
    protected router: Router;
    protected dialog: MatDialog;
    protected entityGroupService: EntityGroupsService;
    protected location: Location;
    protected attributeService: AttributeService;
    protected userPermissionService: UserPermissionsService;
    protected customer: Customer;
    private VERSION_KEY;
    private VERSION_BETA;
    private hasPermission;
    authState: AuthState;
    authUsers: AuthUser;
    constructor(store: Store<AppState>, userService: UserService, authService: AuthService, tenantService: TenantService, customerService: CustomerService, translate: TranslateService, datePipe: DatePipe, router: Router, dialog: MatDialog, entityGroupService: EntityGroupsService, location: Location, attributeService: AttributeService, //Bkav HoanNTh: IOTT-1216: hiển thị login login theo attr devMode của tenant
    userPermissionService: UserPermissionsService);
    saveUser(user: User): Observable<User>;
    resolve(route: ActivatedRouteSnapshot): Observable<EntityTableConfig<User>>;
    updateColumns(include: boolean): void;
    getDefaultComponentData(): void;
    buildColumn(): void;
    onUserAction(action: EntityAction<User>, config: EntityTableConfig<User>): boolean;
    manageOwnerAndGroups($event: Event, user: User): void;
    /**
     * Bkav HienDTk: them
     */
    addUser(): Observable<User>;
    /**
     * Bkav HienDTk: get group - IOTT-364
     */
    getGroup(): EntityGroupInfo;
    updateActionCellDescriptors(auth: AuthState): void;
    configureGroupActions(): Array<GroupActionDescriptor<User>>;
    manageOwner($event: MouseEvent, entities: Array<User>): void;
    checkDeleteUser(): boolean;
    checkLoginAsCustomer(): boolean;
}
