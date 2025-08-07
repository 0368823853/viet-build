import { HttpClient } from "@angular/common/http";
import { PageLink } from "@shared/models/page/page-link";
import { RequestConfig } from "@core/http/http-utils";
import { Observable } from "rxjs";
import { PageData } from "@shared/models/page/page-data";
import { AuthService } from "@core/auth/auth.service";
import { ConvertersModels } from "@app/shared/models/converters.models";
import { ScriptLanguage, TestScriptResult } from "@shared/models/rule-node.models";
import { ConverterTestScriptInputParams } from "@shared/components/dialog/converter-test-dialog.component";
export declare class ConvertersService {
    private http;
    private authService;
    constructor(http: HttpClient, authService: AuthService);
    path: string;
    headers: {
        'Content-Type': string;
        Authorization: string;
    };
    getConverters(pageLink: PageLink, config?: RequestConfig): Observable<PageData<ConvertersModels>>;
    deleteConverter(converterId: string): Observable<Object>;
    addConverter(converter: ConvertersModels): Observable<ConvertersModels>;
    getScriptDefault(url: string): Observable<string>;
    getConverter(converterId: string, config?: RequestConfig): Observable<ConvertersModels>;
    testScript(converterType: string, inputParams: ConverterTestScriptInputParams, scriptLang?: ScriptLanguage, config?: RequestConfig): Observable<TestScriptResult>;
    /**
     * Bkav HienDTk: get converter by solutionId IOTT-1437
     * @param solutionId
     * @param pageLink
     * @param config
     */
    getConverterBySolutionId(solutionId: string, pageLink: PageLink, config?: RequestConfig): Observable<PageData<ConvertersModels>>;
}
