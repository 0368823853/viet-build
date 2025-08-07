import { Actions } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { UserSettingsService } from '@core/http/user-settings.service';
import { AuthActions } from '@core/auth/auth.actions';
export declare class AuthEffects {
    private actions$;
    private store;
    private userSettingsService;
    constructor(actions$: Actions<AuthActions>, store: Store<AppState>, userSettingsService: UserSettingsService);
    persistOpenedMenuSections: import("rxjs").Observable<void> & import("@ngrx/effects").CreateEffectMetadata;
    putUserSettings: import("rxjs").Observable<void> & import("@ngrx/effects").CreateEffectMetadata;
    deleteUserSettings: import("rxjs").Observable<Object> & import("@ngrx/effects").CreateEffectMetadata;
}
