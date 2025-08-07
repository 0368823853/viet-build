import { HttpClient } from "@angular/common/http";
import { PageLink } from "@shared/models/page/page-link";
import { RequestConfig } from "@core/http/http-utils";
import { Observable } from "rxjs";
import { PageData } from "@shared/models/page/page-data";
import { SolutionTemplateModels } from "@shared/models/solution-template.models";
export declare class SolutionTemplateService {
    private http;
    constructor(http: HttpClient);
    getSolutionDescription(solutionTemplateId: string, config?: RequestConfig): Observable<string>;
    /**
     * Bkav HienDTk: get solution by id IOTT-1429
     * @param solutionId
     * @param config
     */
    getSolution(solutionId: string, config?: RequestConfig): Observable<SolutionTemplateModels>;
    /**
     * Bkav HienDTk: delete solution - IOTT-1456
     * @param solutionId
     * @param config
     */
    deleteSolution(solutionId: string, isDeleteEntity?: boolean, config?: RequestConfig): Observable<Object>;
    /**
     * Bkav HuyenDTTk: IOTT-2525, BKAV_FE_8: get all solution
     * Note: Commit cũ liên quan: IOTT-1429
     */
    getSolutionInfos(pageLink: PageLink, config?: RequestConfig): Observable<PageData<SolutionTemplateModels>>;
    /**
     * Bkav HuyenDTTk: IOTT-2532, BKAV_FE_8: save solution
     * Note: Commit cũ liên quan: IOTT-1399
     */
    saveSolution(solution: SolutionTemplateModels, config?: RequestConfig): Observable<SolutionTemplateModels>;
    /**
     * Bkav HuyenDTTk: IOTT-2565, BKAV_FE_8: export ra file .json
     * Note: Commit cũ liên quan: IOTT-1441
     */
    exportSolution(solutionId: string, config?: RequestConfig): Observable<SolutionTemplateModels>;
    /**
     * Bkav HuyenDTTk: IOTT-2505, BKAV_FE_8: install solution
     * Note: Commit cũ liên quan: IOTT-1516
     */
    installSystemSolution(solutionId: string, config?: RequestConfig): Observable<Object>;
    /**
     * Bkav HuyenDTTk: IOTT-2527, BKAV_FE_8: uninstall solution
     * Note: Commit cũ liên quan: IOTT-747
     */
    uninstallSystemSolution(solutionId: string, config?: RequestConfig): Observable<Object>;
}
