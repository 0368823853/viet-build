import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { EntityTableColumn, EntityTableConfig } from '@home/models/entity/entities-table-config.models';
import { TranslateService } from '@ngx-translate/core';
import { DatePipe } from '@angular/common';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { CustomerService } from '@core/http/customer.service';
import { BroadcastService } from '@core/services/broadcast.service';
import { MatDialog } from '@angular/material/dialog';
import { DialogService } from '@core/services/dialog.service';
import { AssetInfo } from '@app/shared/models/asset.models';
import { AssetService } from '@app/core/http/asset.service';
import { HomeDialogsService } from '@home/dialogs/home-dialogs.service';
import { EdgeService } from '@core/http/edge.service';
import { EntityGroupsService } from "@core/http/entity-groups.service";
import { BreakpointObserver } from "@angular/cdk/layout";
import { EntityGroupInfo } from "@shared/models/entity-group.models";
import { UserPermissionsService } from "@core/http/user-permissions.service";
import { BkavAssetsTableConfigResolver } from "@home/pages/asset/bkav-assets-table-config.resolver";
export declare class AssetsInGroupTableConfigResolver extends BkavAssetsTableConfigResolver {
    protected store: Store<AppState>;
    protected broadcast: BroadcastService;
    protected assetService: AssetService;
    protected customerService: CustomerService;
    protected edgeService: EdgeService;
    protected dialogService: DialogService;
    protected homeDialogs: HomeDialogsService;
    protected translate: TranslateService;
    protected entityGroupService: EntityGroupsService;
    protected datePipe: DatePipe;
    protected router: Router;
    protected dialog: MatDialog;
    protected breakpointObserver: BreakpointObserver;
    protected userPermissionService: UserPermissionsService;
    private groupId;
    private group;
    constructor(store: Store<AppState>, broadcast: BroadcastService, assetService: AssetService, customerService: CustomerService, edgeService: EdgeService, dialogService: DialogService, homeDialogs: HomeDialogsService, translate: TranslateService, entityGroupService: EntityGroupsService, datePipe: DatePipe, router: Router, dialog: MatDialog, breakpointObserver: BreakpointObserver, userPermissionService: UserPermissionsService);
    isTableInGroups(): boolean;
    resolve(route: ActivatedRouteSnapshot): Observable<EntityTableConfig<AssetInfo>>;
    /**
     * Bkav HienDTk : get group IOTT-364
     */
    getGroup(): EntityGroupInfo;
    configureColumns(assetScope: string): Array<EntityTableColumn<AssetInfo>>;
}
