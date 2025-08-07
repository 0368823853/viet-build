import { EntityTabsComponent } from "@home/components/entity/entity-tabs.component";
import { RolesModels } from "@shared/models/roles.models";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { UserPermissionsService } from "@core/http/user-permissions.service";
export declare class RolesTabsComponent extends EntityTabsComponent<RolesModels> {
    protected store: Store<AppState>;
    protected userPermissionService: UserPermissionsService;
    constructor(store: Store<AppState>, userPermissionService: UserPermissionsService);
    ngOnInit(): void;
    checkAttribute(): boolean;
    checkTelemetry(): boolean;
}
