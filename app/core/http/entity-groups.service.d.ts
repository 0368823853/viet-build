import { RequestConfig } from './http-utils';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { PageLink } from '@shared/models/page/page-link';
import { PageData } from '@shared/models/page/page-data';
import { EntityGroupModels } from "@shared/models/entity-group.models";
import { BaseData } from "@shared/models/base-data";
import { OwnerInfoId } from "@shared/models/id/owner-info-id";
import { AliasEntityType, EntityType } from "@shared/models/entity-type.models";
import { EntityGroupId } from "@shared/models/id/entity-group-id";
export declare class EntityGroupsService {
    protected http: HttpClient;
    constructor(http: HttpClient);
    getGroupInfo(id: string, config?: RequestConfig): Observable<EntityGroupModels>;
    deleteGroup(id: string, config?: RequestConfig): Observable<Object>;
    /**
     * Bkav HienDTk: get entity group by entity type
     * @param pageLink
     * @param groupType
     * @param config
     */
    getEntityGroupInfoType(pageLink: PageLink, groupType: string, config?: RequestConfig): Observable<PageData<BaseData<OwnerInfoId>>>;
    /**
     * Bkav HienDTk: them IOTT-213
     * @param entityGroup
     * @param config
     */
    saveEntityGroup(entityGroup: EntityGroupModels, config?: RequestConfig): Observable<EntityGroupModels>;
    /**
     * Bkav HienDTk: them IOTT-213
     * @param entityGroupId
     * @param customerEntityGroup
     * @param config
     */
    shareEntityGroup(entityGroupId: string, customerEntityGroup: {
        userGroupId: null;
        allUserGroup: any;
        roleIds: any[];
        ownerId: {
            entityType: EntityType | AliasEntityType;
            id: string;
        };
        readElseWrite: boolean;
    }, config?: RequestConfig): Observable<EntityGroupModels>;
    addEntitiestoEntityGroup(entityGroupId: string, groupIds: string[]): Observable<EntityGroupModels>;
    getEntityInfoGroup(pageLink: PageLink, ownerId: string, ownerType: string, groupType: string, config?: RequestConfig): Observable<PageData<BaseData<EntityGroupId>>>;
    removeEntitiesFromEntityGroup(entityGroupId: string, groupIds: string[]): Observable<EntityGroupModels>;
    getEntityGroupByOwnerAndType(ownerType: string, ownerId: string, groupType: string, pageLink: PageLink, config?: RequestConfig): Observable<PageData<EntityGroupModels>>;
    /**
     * Bkav HienDTk: get entity group by type
     * @param groupType
     * @param pageLink
     * @param config
     */
    getEntityGroupByType(groupType: string, pageLink: PageLink, config?: RequestConfig): Observable<PageData<EntityGroupModels>>;
    makeEntityGroupPublic(entityGroupId: string, config?: RequestConfig): Observable<EntityGroupModels>;
    makeEntityGroupPrivate(entityGroupId: string, config?: RequestConfig): Observable<EntityGroupModels>;
    getSharedGroup(groupType: string, pageLink: PageLink, config?: RequestConfig): Observable<PageData<EntityGroupModels>>;
    /**
     * Bkav HienDTk: tab phan quyen
     * @param ownerId
     * @param ownerType
     * @param groupType
     * @param groupName
     * @param config
     */
    getEntityGroupByOwnerAndNameAndType(ownerId: string, ownerType: string, groupType: string, groupName: string, config?: RequestConfig): Observable<EntityGroupModels>;
    /**
     * Bkav HienDTk: get entityGroup by SolutionId - IOTT-1349
     * @param solutionId
     * @param config
     */
    getEntityGroupBySolutionId(solutionId: string, pageLink: PageLink, config?: RequestConfig): Observable<PageData<EntityGroupModels>>;
}
