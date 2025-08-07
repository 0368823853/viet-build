import { DevicesTableConfigResolver } from "@home/pages/device/devices-table-config.resolver";
import { ActivatedRouteSnapshot, Router } from "@angular/router";
import { Observable } from "rxjs";
import { EntityTableConfig } from "@home/models/entity/entities-table-config.models";
import { DeviceInfo } from "@shared/models/device.models";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { BroadcastService } from "@core/services/broadcast.service";
import { DeviceService } from "@core/http/device.service";
import { CustomerService } from "@core/http/customer.service";
import { DialogService } from "@core/services/dialog.service";
import { EdgeService } from "@core/http/edge.service";
import { HomeDialogsService } from "@home/dialogs/home-dialogs.service";
import { TranslateService } from "@ngx-translate/core";
import { EntityGroupsService } from "@core/http/entity-groups.service";
import { DatePipe } from "@angular/common";
import { MatDialog } from "@angular/material/dialog";
import { EntityGroupInfo } from "@shared/models/entity-group.models";
import { BreakpointObserver } from "@angular/cdk/layout";
import { UserPermissionsService } from "@core/http/user-permissions.service";
import { WhiteLabelingService } from "@core/http/white-labeling.service";
/**
 * Create by HienDTk on 06/07/2023
 * resolver device in group
 */
export declare class DeviceInGroupTableConfigResolver extends DevicesTableConfigResolver {
    protected store: Store<AppState>;
    protected broadcast: BroadcastService;
    protected deviceService: DeviceService;
    protected customerService: CustomerService;
    protected dialogService: DialogService;
    protected edgeService: EdgeService;
    protected homeDialogs: HomeDialogsService;
    protected translate: TranslateService;
    protected entityGroupService: EntityGroupsService;
    protected datePipe: DatePipe;
    protected router: Router;
    protected dialog: MatDialog;
    protected breakpointObserver: BreakpointObserver;
    protected userPermissionService: UserPermissionsService;
    protected whiteLabelingService: WhiteLabelingService;
    private groupId;
    private group;
    constructor(store: Store<AppState>, broadcast: BroadcastService, deviceService: DeviceService, customerService: CustomerService, dialogService: DialogService, edgeService: EdgeService, homeDialogs: HomeDialogsService, translate: TranslateService, entityGroupService: EntityGroupsService, datePipe: DatePipe, router: Router, dialog: MatDialog, breakpointObserver: BreakpointObserver, userPermissionService: UserPermissionsService, whiteLabelingService: WhiteLabelingService);
    isTableInGroups(): boolean;
    resolve(route: ActivatedRouteSnapshot): Observable<EntityTableConfig<DeviceInfo>>;
    /**
     * Bkav HienDTk : get group IOTT-364
     */
    getGroup(): EntityGroupInfo;
}
