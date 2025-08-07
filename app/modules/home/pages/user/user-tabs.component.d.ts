import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { EntityTabsComponent } from '../../components/entity/entity-tabs.component';
import { User } from '@app/shared/models/user.model';
import { UserPermissionsService } from "@core/http/user-permissions.service";
export declare class UserTabsComponent extends EntityTabsComponent<User> {
    protected store: Store<AppState>;
    protected userPermissionService: UserPermissionsService;
    constructor(store: Store<AppState>, userPermissionService: UserPermissionsService);
    ngOnInit(): void;
    checkAttribute(): boolean;
    checkTelemetry(): boolean;
}
