import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Actions } from '@ngrx/effects';
import { TranslateService } from '@ngx-translate/core';
import { SettingsActions } from './settings.actions';
import { AppState } from '@app/core/core.state';
import { LocalStorageService } from '@app/core/local-storage/local-storage.service';
import { TitleService } from '@app/core/services/title.service';
import { UtilsService } from '@core/services/utils.service';
import { CustomTranslationService } from "@core/services/custom-translation.service";
export declare const SETTINGS_KEY = "SETTINGS";
export declare class SettingsEffects {
    private actions$;
    private store;
    private utils;
    private router;
    private localStorageService;
    private titleService;
    private translate;
    private customTranslate;
    constructor(actions$: Actions<SettingsActions>, store: Store<AppState>, utils: UtilsService, router: Router, localStorageService: LocalStorageService, titleService: TitleService, translate: TranslateService, customTranslate: CustomTranslationService);
    setTranslateServiceLanguage: import("rxjs").Observable<import("./settings.models").SettingsState> & import("@ngrx/effects").CreateEffectMetadata;
    setTitle: import("rxjs").Observable<import("./settings.actions").ActionSettingsChangeLanguage | import("@angular/router").Event> & import("@ngrx/effects").CreateEffectMetadata;
    setPublicId: import("rxjs").Observable<import("@angular/router").Event> & import("@ngrx/effects").CreateEffectMetadata;
}
