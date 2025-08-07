import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GeneralWhiteLabelParam, LoginWhiteLabelParam } from '@shared/models/white-labeling.models';
import { RequestConfig } from '@core/http/http-utils';
import { WhiteLabeling } from '@shared/models/white-labeling.models';
import { GeneralWhitelabelService } from "@core/services/general-whitelabel.service";
export declare class WhiteLabelingService {
    private http;
    private generalService;
    cachedLoginWhiteLabelParams: LoginWhiteLabelParam | null;
    private cachedGeneralWhiteLabelParams;
    constructor(http: HttpClient, generalService: GeneralWhitelabelService);
    getCurrentLoginWhiteLabelParams(customerId?: string, config?: RequestConfig): Observable<LoginWhiteLabelParam>;
    saveLoginWhiteLabelParams(loginWhiteLabelParam: LoginWhiteLabelParam, customerId?: string, config?: RequestConfig): Observable<LoginWhiteLabelParam>;
    getMailTemplate(): Observable<WhiteLabeling>;
    saveMailTemplate(whiteLabeling: WhiteLabeling): Observable<WhiteLabeling>;
    getLoginWhiteLabelByDomainName(): Observable<LoginWhiteLabelParam>;
    getGeneralWhiteLabel(customerId?: string, config?: RequestConfig): Observable<GeneralWhiteLabelParam>;
    getCacheGeneral(): GeneralWhiteLabelParam;
    saveGeneral(body: GeneralWhiteLabelParam, customerId?: string): Observable<GeneralWhiteLabelParam>;
    deleteGeneral(customerId?: string, config?: RequestConfig): Observable<GeneralWhiteLabelParam>;
    resolveImageUrl(type: string, logoImageUrl: string): string | null;
    deleteLogin(customerId?: string, config?: RequestConfig): Observable<LoginWhiteLabelParam>;
}
