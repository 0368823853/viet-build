import { Resolve, Routes } from '@angular/router';
import { User } from '@shared/models/user.model';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { UserService } from '@core/http/user.service';
import { Observable } from 'rxjs';
import { TwoFactorAuthProviderType } from '@shared/models/two-factor-auth.models';
import { TwoFactorAuthenticationService } from '@core/http/two-factor-authentication.service';
export declare class UserProfileResolver implements Resolve<User> {
    private store;
    private userService;
    constructor(store: Store<AppState>, userService: UserService);
    resolve(): Observable<User>;
}
export declare class UserTwoFAProvidersResolver implements Resolve<Array<TwoFactorAuthProviderType>> {
    private twoFactorAuthService;
    constructor(twoFactorAuthService: TwoFactorAuthenticationService);
    resolve(): Observable<Array<TwoFactorAuthProviderType>>;
}
export declare const securityRoutes: Routes;
export declare class SecurityRoutingModule {
}
