import { RequestConfig } from './http-utils';
import { ActivationLinkInfo, User, UserEmailInfo } from '@shared/models/user.model';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { PageLink } from '@shared/models/page/page-link';
import { PageData } from '@shared/models/page/page-data';
import { EntityGroupModels } from "@shared/models/entity-group.models";
export declare class UserService {
    private http;
    constructor(http: HttpClient);
    getUsers(pageLink: PageLink, config?: RequestConfig): Observable<PageData<User>>;
    getTenantAdmins(tenantId: string, pageLink: PageLink, config?: RequestConfig): Observable<PageData<User>>;
    getCustomerUsers(customerId: string, pageLink: PageLink, config?: RequestConfig): Observable<PageData<User>>;
    getUsersForAssign(alarmId: string, pageLink: PageLink, config?: RequestConfig): Observable<PageData<UserEmailInfo>>;
    getUser(userId: string, config?: RequestConfig): Observable<User>;
    saveUser(user: User, sendActivationMail?: boolean, entityGroupIds?: string, config?: RequestConfig): Observable<User>;
    deleteUser(userId: string, config?: RequestConfig): Observable<Object>;
    getActivationLink(userId: string, config?: RequestConfig): Observable<string>;
    getActivationLinkInfo(userId: string, config?: RequestConfig): Observable<ActivationLinkInfo>;
    sendActivationEmail(email: string, config?: RequestConfig): Observable<Object>;
    setUserCredentialsEnabled(userId: string, userCredentialsEnabled?: boolean, config?: RequestConfig): Observable<any>;
    findUsersByQuery(pageLink: PageLink, config?: RequestConfig): Observable<PageData<UserEmailInfo>>;
    getAllUser(ownerId: string, includeCustomers: boolean, pageLink: PageLink, config?: RequestConfig): Observable<PageData<User>>;
    getGroupUser(pageLink: PageLink, config?: RequestConfig): Observable<PageData<EntityGroupModels>>;
    getUserInGroup(groupId: string, pageLink: PageLink, config?: RequestConfig): Observable<PageData<User>>;
    getUserInfo(userId: string, config?: RequestConfig): Observable<User>;
    getCustomerUserInfos(customerId: string, includeCustomers: boolean, pageLink: PageLink, config?: RequestConfig): Observable<PageData<User>>;
    /**
     * Bkav HienDTk: get user by name
     * @param name
     * @param includeCustomers
     * @param pageLink
     * @param config
     */
    getUserInfoByOwnerIdAndName(name: string, config?: RequestConfig): Observable<User>;
    getActivateToken(userId: string, config?: RequestConfig): Observable<string>;
    /**
     * Bkav HienDTk: them
     * @param pageLink
     * @param config
     */
    getUserAll(pageLink: PageLink, config?: RequestConfig): Observable<PageData<User>>;
    getUserTokenSSO(userId: string, config?: RequestConfig): Observable<any>;
    getCustomerUser(pageLink: PageLink, config?: RequestConfig): Observable<PageData<User>>;
}
