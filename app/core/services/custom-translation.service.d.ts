import { TranslateService } from '@ngx-translate/core';
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { AttributeData } from "@shared/models/telemetry/telemetry.models";
import { Observable } from "rxjs";
import { HttpClient } from "@angular/common/http";
/**
 * Create by HoanNTh 23.11.2023
 * service thực hiện việc get customTranslation attribute và update cho translation
 */
export declare class CustomTranslationService {
    private translate;
    private http;
    private store;
    constructor(translate: TranslateService, http: HttpClient, store: Store<AppState>);
    loadCustomTranslation(): Observable<AttributeData>;
    updateCustomTranslation(): void;
}
export declare const getUserLangSetting: (store: Store<AppState>) => string;
