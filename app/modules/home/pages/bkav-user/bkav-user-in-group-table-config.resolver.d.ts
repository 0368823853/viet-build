import { BkavUsersTableConfigResolver } from "@home/pages/bkav-user/bkav-users-table-config.resolver";
import { EntityTableConfig } from "@home/models/entity/entities-table-config.models";
import { User } from "@shared/models/user.model";
import { ActivatedRouteSnapshot, Router } from "@angular/router";
import { Observable } from "rxjs";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { UserService } from "@core/http/user.service";
import { AuthService } from "@core/auth/auth.service";
import { TenantService } from "@core/http/tenant.service";
import { CustomerService } from "@core/http/customer.service";
import { TranslateService } from "@ngx-translate/core";
import { DatePipe, Location } from "@angular/common";
import { MatDialog } from "@angular/material/dialog";
import { EntityGroupsService } from "@core/http/entity-groups.service";
import { EntityGroupInfo } from "@shared/models/entity-group.models";
import { AttributeService } from "@core/http/attribute.service";
import { UserPermissionsService } from "@core/http/user-permissions.service";
/**
 * Bkav PhucDVb:
 */
export declare class BkavUsersInGroupTableConfigResolver extends BkavUsersTableConfigResolver {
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
    groupId: string;
    private group;
    constructor(store: Store<AppState>, userService: UserService, authService: AuthService, tenantService: TenantService, customerService: CustomerService, translate: TranslateService, datePipe: DatePipe, router: Router, dialog: MatDialog, entityGroupService: EntityGroupsService, location: Location, attributeService: AttributeService, userPermissionService: UserPermissionsService);
    resolve(route: ActivatedRouteSnapshot): Observable<EntityTableConfig<User>>;
    buildColumn(): void;
    /**
     * Bkav HienDTk: get group IOTT-364
     */
    getGroup(): EntityGroupInfo;
}
