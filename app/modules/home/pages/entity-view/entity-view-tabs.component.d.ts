import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { EntityTabsComponent } from '../../components/entity/entity-tabs.component';
import { EntityViewInfo } from '@app/shared/models/entity-view.models';
export declare class EntityViewTabsComponent extends EntityTabsComponent<EntityViewInfo> {
    protected store: Store<AppState>;
    constructor(store: Store<AppState>);
    ngOnInit(): void;
}
