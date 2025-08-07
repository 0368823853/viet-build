import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { RequestConfig } from '@core/http/http-utils';
import { UsageInfo } from '@shared/models/usage.models';
export declare class UsageInfoService {
    private http;
    constructor(http: HttpClient);
    getUsageInfo(config?: RequestConfig): Observable<UsageInfo>;
}
