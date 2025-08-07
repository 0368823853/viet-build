import { HttpClient } from "@angular/common/http";
import { RequestConfig } from "@core/http/http-utils";
export declare class UserPermissionsService {
    private http;
    constructor(http: HttpClient);
    private permissions;
    private userPermissions;
    loadUserPermissionsInfo(config?: RequestConfig): import("rxjs").Observable<any>;
    hasReadEntityPermission(resource: string): any;
    hasGenericReadPermission(resource: string): any;
    hasGenericWritePermission(resource: string): boolean;
    hasGenericCreatePermission(resource: string): boolean;
    hasGenericDeletePermission(resource: string): boolean;
    hasGenericReadAttribute(resource: string): boolean;
    hasGenericReadTelemetry(resource: string): boolean;
    hasGenericReadCredentials(resource: string): boolean;
    hasGenericReadManageOwnerAndGroup(resource: string): boolean;
    hasGenericReadLogin(resource: string): boolean;
}
