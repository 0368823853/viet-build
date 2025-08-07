import { HttpClient } from "@angular/common/http";
import { AuthService } from "@core/auth/auth.service";
import { PageLink } from "@shared/models/page/page-link";
import { RequestConfig } from "@core/http/http-utils";
import { Observable } from "rxjs";
import { PageData } from "@shared/models/page/page-data";
import { BaseData } from "@shared/models/base-data";
import { OwnerInfoId } from "@shared/models/id/owner-info-id";
export declare class OwnerService {
    private http;
    private authService;
    constructor(http: HttpClient, authService: AuthService);
    /**
     * Bkav HienDTk: get ownerInfo
     * @param pageLink
     * @param config
     */
    getOwner(pageLink: PageLink, config?: RequestConfig): Observable<PageData<BaseData<OwnerInfoId>>>;
    /**
     * Bkav HienDTk: get OwnerInfos
     * @param ownerId
     * @param ownerType
     * @param config
     */
    getOwnerbyId(ownerId: string, ownerType: string, config?: RequestConfig): Observable<BaseData<OwnerInfoId>>;
    changeOwnerToCustomer(ownerId: string, entityType: string, entityId: string, groupIds: string[]): Observable<OwnerInfoId>;
    changeOwnerToTenant(ownerId: string, entityType: string, entityId: string, groupIds: string[]): Observable<OwnerInfoId>;
    /**
     * Bkav HienDTk: them
     * @param pageLink
     * @param config
     */
    getOwnerAll(pageLink: PageLink, config?: RequestConfig): Observable<PageData<BaseData<OwnerInfoId>>>;
}
