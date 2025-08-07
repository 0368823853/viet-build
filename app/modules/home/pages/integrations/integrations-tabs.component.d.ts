import { EntityTabsComponent } from "@home/components/entity/entity-tabs.component";
import { IntegrationsInfo } from "@shared/models/integrations.models";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
export declare class IntegrationsTabsComponent extends EntityTabsComponent<IntegrationsInfo> {
    protected store: Store<AppState>;
    constructor(store: Store<AppState>);
}
