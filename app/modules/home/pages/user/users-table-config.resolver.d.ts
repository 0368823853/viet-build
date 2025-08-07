import { ActivatedRouteSnapshot, Resolve, Router } from '@angular/router';
import { EntityTableConfig } from '@home/models/entity/entities-table-config.models';
import { TranslateService } from '@ngx-translate/core';
import { DatePipe, Location } from '@angular/common';
import { User } from '@shared/models/user.model';
import { UserService } from '@core/http/user.service';
import { CustomerService } from '@core/http/customer.service';
import { Observable } from 'rxjs';
import { Authority } from '@shared/models/authority.enum';
import { MatDialog } from '@angular/material/dialog';
import { EntityAction } from '@home/models/entity/entity-component.models';
import { AuthState } from '@core/auth/auth.models';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { AuthService } from '@core/auth/auth.service';
import { TenantService } from '@app/core/http/tenant.service';
export interface UsersTableRouteData {
    authority: Authority;
}
export declare class UsersTableConfigResolver implements Resolve<EntityTableConfig<User>> {
    protected store: Store<AppState>;
    protected userService: UserService;
    protected authService: AuthService;
    protected tenantService: TenantService;
    protected customerService: CustomerService;
    protected translate: TranslateService;
    protected datePipe: DatePipe;
    protected router: Router;
    protected dialog: MatDialog;
    protected location: Location;
    readonly config: EntityTableConfig<User>;
    protected tenantId: string;
    protected customerId: string;
    protected authority: Authority;
    protected authUser: User;
    constructor(store: Store<AppState>, userService: UserService, authService: AuthService, tenantService: TenantService, customerService: CustomerService, translate: TranslateService, datePipe: DatePipe, router: Router, dialog: MatDialog, location: Location);
    resolve(route: ActivatedRouteSnapshot): Observable<EntityTableConfig<User>>;
    updateActionCellDescriptors(auth: AuthState): void;
    saveUser(user: User): Observable<User>;
    addUser(): Observable<User>;
    private openUser;
    loginAsUser($event: Event, user: User): void;
    displayActivationLink($event: Event, user: User): void;
    resendActivation($event: Event, user: User): void;
    setUserCredentialsEnabled($event: Event, user: User, userCredentialsEnabled: boolean): void;
    onUserAction(action: EntityAction<User>, config: EntityTableConfig<User>): boolean;
    getDefaultComponentData(): void;
    buildColumn(): void;
}
