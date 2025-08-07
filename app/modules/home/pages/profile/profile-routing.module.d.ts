import { Resolve, Routes } from '@angular/router';
import { User } from '@shared/models/user.model';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { UserService } from '@core/http/user.service';
import { Observable } from 'rxjs';
export declare class UserProfileResolver implements Resolve<User> {
    private store;
    private userService;
    constructor(store: Store<AppState>, userService: UserService);
    resolve(): Observable<User>;
}
export declare const profileRoutes: Routes;
export declare class ProfileRoutingModule {
}
