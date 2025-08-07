import { HttpClient } from "@angular/common/http";
import { AuthService } from "@core/auth/auth.service";
import { RequestConfig } from "@core/http/http-utils";
import { Observable } from "rxjs";
import { GroupPermissionModels } from "@shared/models/group-permission.models";
import { GroupPermissionInfo } from '@app/shared/models/roles.models';
export declare class GroupPermissionService {
    private http;
    private authService;
    constructor(http: HttpClient, authService: AuthService);
    /**
     * Bkav HienDTk: save group permission
     * @param groupPermission
     * @param config
     */
    saveGroupPermission(groupPermission: GroupPermissionModels, config?: RequestConfig): Observable<GroupPermissionModels>;
    /**
     * Bkav HienDTk: them get group permission by userGroupId
     * @param userGroupId
     * @param config
     */
    getGoupPermissionByUserGroupId(userGroupId: string, config?: RequestConfig): Observable<Object>;
    /**
     * Bkav HienDTk: delete group permission
     * @param groupPermissionId
     * @param config
     */
    deleteGroupPermission(groupPermissionId: string, config?: RequestConfig): Observable<Object>;
    mapToGroupPermissionInfos(groupPermissions: Array<GroupPermissionModels>, config?: RequestConfig): Observable<Array<GroupPermissionInfo>>;
}
