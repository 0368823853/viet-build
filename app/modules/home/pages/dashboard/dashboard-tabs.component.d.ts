import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { EntityTabsComponent } from '../../components/entity/entity-tabs.component';
import { Dashboard } from '@shared/models/dashboard.models';
import { UserPermissionsService } from "@core/http/user-permissions.service";
export declare class DashboardTabsComponent extends EntityTabsComponent<Dashboard> {
    protected store: Store<AppState>;
    protected userPermissionService: UserPermissionsService;
    constructor(store: Store<AppState>, userPermissionService: UserPermissionsService);
    ngOnInit(): void;
    checkAttribute(): boolean;
    checkTelemetry(): boolean;
}
