import { EntityTabsComponent } from "@home/components/entity/entity-tabs.component";
import { EntityGroupModels } from "@shared/models/entity-group.models";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
export declare class DashboardGroupTabComponent extends EntityTabsComponent<EntityGroupModels> {
    protected store: Store<AppState>;
    constructor(store: Store<AppState>);
    isTabShared(): boolean;
}
