import { HttpClient } from "@angular/common/http";
import { PageLink } from "@shared/models/page/page-link";
import { RequestConfig } from "@core/http/http-utils";
import { Observable } from "rxjs";
import { PageData } from "@shared/models/page/page-data";
import { AuthService } from "@core/auth/auth.service";
import { IntegrationsInfo, IntegrationsModels } from "@shared/models/integrations.models";
export declare class IntegrationsService {
    private http;
    private authService;
    constructor(http: HttpClient, authService: AuthService);
    /**
     * Bkav HienDTk: get integration
     * @param pageLink
     * @param config
     */
    getIntegrations(pageLink: PageLink, config?: RequestConfig): Observable<PageData<IntegrationsModels>>;
    /**
     * Bkav HienDTk: xoa integrations(IOTT-190)
     * @param integrationId
     * @param config
     */
    deleteIntegration(integrationId: string, config?: RequestConfig): Observable<Object>;
    /**
     * Bkav HienDTk:
     * @param integration
     * @param config
     */
    saveIntegration(integration: IntegrationsInfo, config?: RequestConfig): Observable<IntegrationsInfo>;
    /**
     * HienDTk: get integration by id
     * @param integrationId
     * @param config
     */
    getIntegrationbyId(integrationId: string, config?: RequestConfig): Observable<IntegrationsInfo>;
    getIntegration(integrationId: string, config?: RequestConfig): Observable<IntegrationsInfo>;
    /**
     * Bkav HienDTk: them get integration by solutionId
     * @param solutionId
     * @param pageLink
     * @param config
     */
    getIntegrationBySolutionId(solutionId: string, pageLink: PageLink, config?: RequestConfig): Observable<PageData<IntegrationsInfo>>;
}
