import { TranslateLoader } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
export declare class TranslateDefaultLoader implements TranslateLoader {
    private http;
    constructor(http: HttpClient);
    getTranslation(lang: string): Observable<object>;
}
