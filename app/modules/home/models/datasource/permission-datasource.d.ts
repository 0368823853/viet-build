import { CollectionViewer, DataSource, SelectionModel } from "@angular/cdk/collections";
import { PermissionInfo } from "@shared/models/roles.models";
import { Observable } from "rxjs";
import { PageData } from "@shared/models/page/page-data";
import { EntityId } from "@shared/models/id/entity-id";
import { PageLink } from "@shared/models/page/page-link";
import { TranslateService } from "@ngx-translate/core";
import { RoleService } from "@core/http/role.service";
/**
 * Create by HienDTk on 03/01/2024
 * data source cho tan permission
 */
export declare class PermissionDatasource implements DataSource<PermissionInfo> {
    private roleService;
    private translate;
    private permissionsSubject;
    private pageDataSubject;
    pageData$: Observable<PageData<PermissionInfo>>;
    selection: SelectionModel<PermissionInfo>;
    private allPermissions;
    constructor(roleService: RoleService, translate: TranslateService);
    connect(collectionViewer: CollectionViewer): Observable<PermissionInfo[] | ReadonlyArray<PermissionInfo>>;
    disconnect(collectionViewer: CollectionViewer): void;
    /**
     * Bkav HienDTk: load permission
     * @param direction
     * @param entityId
     * @param pageLink
     * @param reload
     * @param isUserGroup //Thêm isUserGroup cho TH tab roles của group user
     */
    loadPermissions(entityId: EntityId, pageLink: PageLink, reload?: boolean, isUserGroup?: boolean): Observable<PageData<PermissionInfo>>;
    fetchPermissions(entityId: EntityId, pageLink: PageLink, isUserGroup?: boolean): Observable<PageData<PermissionInfo>>;
    getAllRelations(entityId: EntityId, isUserGroup?: boolean): Observable<Array<PermissionInfo>>;
    isAllSelected(): Observable<boolean>;
    isEmpty(): Observable<boolean>;
    total(): Observable<number>;
    masterToggle(): void;
}
