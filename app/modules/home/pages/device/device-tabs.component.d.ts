import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { DeviceInfo } from '@shared/models/device.models';
import { EntityTabsComponent } from '../../components/entity/entity-tabs.component';
import { UserPermissionsService } from "@core/http/user-permissions.service";
export declare class DeviceTabsComponent extends EntityTabsComponent<DeviceInfo> {
    protected store: Store<AppState>;
    protected userPermissionService: UserPermissionsService;
    constructor(store: Store<AppState>, userPermissionService: UserPermissionsService);
    ngOnInit(): void;
    checkAttribute(): boolean;
    checkTelemetry(): boolean;
}
