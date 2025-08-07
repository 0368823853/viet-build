import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
export declare class UiSettingsService {
    private http;
    private helpBaseUrlObservable;
    constructor(http: HttpClient);
    getHelpBaseUrl(): Observable<string>;
}
