import { HttpClient } from "@angular/common/http";
import { RequestConfig } from "@core/http/http-utils";
import { Observable } from "rxjs";
export declare class RuleEngineService {
    private http;
    constructor(http: HttpClient);
    handleRuleEngineRequest(ruleChainId: string, body: any, config?: RequestConfig): Observable<any>;
}
