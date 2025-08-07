import { HttpClient } from "@angular/common/http";
import { PageLink } from "@shared/models/page/page-link";
import { RequestConfig } from "@core/http/http-utils";
import { Observable } from "rxjs";
import { PageData } from "@shared/models/page/page-data";
import { IntegrationsModels } from "@shared/models/integrations.models";
import { PermissionInfo, PermissionModel, RolesModels } from "@shared/models/roles.models";
export declare class RoleService {
    private http;
    constructor(http: HttpClient);
    private permissions;
    getRoles(pageLink: PageLink, config?: RequestConfig, type?: string): Observable<PageData<RolesModels>>;
    getAllowedPermissions(config?: RequestConfig): any;
    /**
     * Bkav HienDTk: get role cua 1 user
     * @param userId
     * @param config
     */
    getRoleByUserId(userId: string, config?: RequestConfig): Observable<any>;
    /**
     * Bkav HienDTk: API dung tren UI do khong lay duoc doi tuong PageLink
     * @param pageSize
     * @param page
     * @param textSearch
     * @param config
     */
    getRoleUi(pageSize: number, page: number, textSearch?: string, config?: RequestConfig): Observable<PageData<IntegrationsModels>>;
    /**
     * Bkav HienDTk: xoa role(IOTT-902)
     * @param integrationId
     * @param config
     */
    deleteRole(roleId: string, config?: RequestConfig): Observable<Object>;
    /**
     * Bkav HienDTk
     * @param role
     * @param config
     */
    saveRole(role: RolesModels, config?: RequestConfig): Observable<RolesModels>;
    /**
     * Bkav HienDTk: them api get entity group permission
     * @param entityGroupId
     * @param config
     */
    getEntityGroupPermissions(entityGroupId: string, config?: RequestConfig): Observable<Array<PermissionInfo>>;
    /**
     * Bkav HienDTk: xoa group permission - IOTT-986
     * @param groupPermissionId
     * @param config
     */
    deleteGroupPermission(groupPermissionId: string, config?: RequestConfig): Observable<Object>;
    /**
     * Bkav HienDTk: save group permission
     * @param permission
     * @param config
     */
    saveGroupPermission(permission: PermissionModel, config?: RequestConfig): Observable<Object>;
    /**
     * Bkav HienDTk: get role by solutionId IOTT-1458
     * @param solutionId
     * @param pageLink
     * @param config
     */
    getRolesBySolutionId(solutionId: string, pageLink: PageLink, config?: RequestConfig): Observable<PageData<RolesModels>>;
    getUserGroupPermissions(userGroupId: string, config?: RequestConfig): Observable<Array<PermissionInfo>>;
    getRoleById(roleId: string, config?: RequestConfig): Observable<any>;
}
