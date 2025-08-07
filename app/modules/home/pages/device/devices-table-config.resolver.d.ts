import { ActivatedRoute, ActivatedRouteSnapshot, Resolve, Router } from '@angular/router';
import { CellActionDescriptor, EntityTableColumn, EntityTableConfig, GroupActionDescriptor, HeaderActionDescriptor } from '@home/models/entity/entities-table-config.models';
import { TranslateService } from '@ngx-translate/core';
import { DatePipe } from '@angular/common';
import { EntityAction } from '@home/models/entity/entity-component.models';
import { Device, DeviceInfo, DeviceInfoQuery } from '@app/shared/models/device.models';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { DeviceService } from '@app/core/http/device.service';
import { CustomerService } from '@core/http/customer.service';
import { Customer } from '@app/shared/models/customer.model';
import { BroadcastService } from '@core/services/broadcast.service';
import { MatDialog } from '@angular/material/dialog';
import { DialogService } from '@core/services/dialog.service';
import { DeviceId } from '@app/shared/models/id/device-id';
import { HomeDialogsService } from '@home/dialogs/home-dialogs.service';
import { EdgeService } from '@core/http/edge.service';
import { PageLink } from '@shared/models/page/page-link';
import { EntityId } from '@shared/models/id/entity-id';
import { EntityGroupsService } from "@core/http/entity-groups.service";
import { AuthUser } from "@shared/models/user.model";
import { EntityGroupInfo } from "@shared/models/entity-group.models";
import { BreakpointObserver } from "@angular/cdk/layout";
import { UserPermissionsService } from "@core/http/user-permissions.service";
import { WhiteLabelingService } from "@core/http/white-labeling.service";
import { AuthState } from "@core/auth/auth.models";
export declare class DevicesTableConfigResolver implements Resolve<EntityTableConfig<DeviceInfo>> {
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
    protected readonly config: EntityTableConfig<DeviceInfo>;
    protected customerId: string;
    protected customer: Customer;
    private hasPermission;
    private customerIdParam;
    authState: AuthState;
    authUser: AuthUser;
    constructor(store: Store<AppState>, broadcast: BroadcastService, deviceService: DeviceService, customerService: CustomerService, dialogService: DialogService, edgeService: EdgeService, homeDialogs: HomeDialogsService, translate: TranslateService, entityGroupService: EntityGroupsService, datePipe: DatePipe, router: Router, dialog: MatDialog, breakpointObserver: BreakpointObserver, userPermissionService: UserPermissionsService, whiteLabelingService: WhiteLabelingService);
    resolve(route: ActivatedRouteSnapshot): Observable<EntityTableConfig<DeviceInfo>>;
    onLoadAction(route: ActivatedRoute): void;
    configureColumns(deviceScope: string): Array<EntityTableColumn<DeviceInfo>>;
    private deviceState;
    private deviceStateStyle;
    configureEntityFunctions(deviceScope: string): void;
    prepareDeviceInfoQuery(pageLink: PageLink): DeviceInfoQuery;
    configureCellActions(deviceScope: string): Array<CellActionDescriptor<DeviceInfo>>;
    configureGroupActions(deviceScope: string): Array<GroupActionDescriptor<DeviceInfo>>;
    configureAddActions(deviceScope: string): Array<HeaderActionDescriptor>;
    private openDevice;
    importDevices($event: Event): void;
    deviceWizard($event: Event): void;
    addDevicesToCustomer($event: Event): void;
    makePublic($event: Event, device: Device): void;
    assignToCustomer($event: Event, deviceIds: Array<DeviceId>): void;
    unassignFromCustomer($event: Event, device: DeviceInfo): void;
    unassignDevicesFromCustomer($event: Event, devices: Array<DeviceInfo>): void;
    manageCredentials($event: Event, device: Device): void;
    onDeviceAction(action: EntityAction<DeviceInfo>, config: EntityTableConfig<DeviceInfo>): boolean;
    addDevicesToEdge($event: Event): void;
    unassignFromEdge($event: Event, device: DeviceInfo): void;
    unassignDevicesFromEdge($event: Event, devices: Array<DeviceInfo>): void;
    checkConnectivity($event: Event, deviceId: EntityId, afterAdd?: boolean): void;
    isTableInGroups(): boolean;
    /**
     * Bkav HienDTk: tinh nang manage owner and group IOTT-294
     * @param $event
     * @param deviceInfo
     */
    manageOwnerAndGroups($event: Event, deviceInfo: DeviceInfo): void;
    /**
     * Bkav HienDTk: them
     */
    updateColumns(): void;
    /**
     * Bkav HienDTk: check xem co group hay khong
     */
    getGroup(): EntityGroupInfo;
    manageOwner($event: MouseEvent, entityIds: Array<DeviceInfo>): void;
    getConfigHideConnectivityDialog(): void;
    checkDeleteDevice(): boolean;
    checkDetailsReadonly(): boolean;
}
