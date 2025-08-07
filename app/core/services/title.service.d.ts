import { Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
export declare class TitleService {
    private translate;
    private title;
    constructor(translate: TranslateService, title: Title);
    setTitle(snapshot: ActivatedRouteSnapshot, lazyTranslate?: TranslateService): void;
    setAppTitle(appTitle: string): void;
}
