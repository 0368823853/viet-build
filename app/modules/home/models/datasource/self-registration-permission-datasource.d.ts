import { CollectionViewer, DataSource, SelectionModel } from '@angular/cdk/collections';
import { GroupPermissionInfo } from '@shared/models/roles.models';
import { Observable } from 'rxjs';
import { PageData } from '@shared/models/page/page-data';
import { PageLink } from '@shared/models/page/page-link';
import { GroupPermissionService } from '@app/core/http/group-permission.service';
import { GroupPermissionModels } from '@app/shared/models/group-permission.models';
/**
 * Created by TienPVd on 23/4/2025
 * Bkav TienPVd: BKAV_FE_17, IOTT-2764: [Self Register] Code giao diện
 * Datasource cho group permissiions table, quản lý hiển thị, phân trang, sắp xếp và chọn quyền tại front-end
 */
export declare class SelfRegistrationPermissionDatasource implements DataSource<GroupPermissionInfo> {
    private groupPermissionService;
    private permissionsSubject;
    private pageDataSubject;
    pageData$: Observable<PageData<GroupPermissionInfo>>;
    selection: SelectionModel<GroupPermissionInfo>;
    private allPermissions;
    constructor(groupPermissionService: GroupPermissionService);
    connect(collectionViewer: CollectionViewer): Observable<GroupPermissionInfo[] | ReadonlyArray<GroupPermissionInfo>>;
    disconnect(collectionViewer: CollectionViewer): void;
    loadPermissions(groupPermissions: Array<GroupPermissionModels>, pageLink: PageLink, reload?: boolean): Observable<PageData<GroupPermissionInfo>>;
    fetchPermissionInfos(groupPermissions: Array<GroupPermissionModels>, pageLink: PageLink): Observable<PageData<GroupPermissionInfo>>;
    mapToGroupPermissionInfos(groupPermissions: Array<GroupPermissionModels>): Observable<Array<GroupPermissionInfo>>;
    isAllSelected(): Observable<boolean>;
    isEmpty(): Observable<boolean>;
    total(): Observable<number>;
    masterToggle(): void;
}
