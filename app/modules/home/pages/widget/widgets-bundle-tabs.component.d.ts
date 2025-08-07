import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { EntityTabsComponent } from '../../components/entity/entity-tabs.component';
import { WidgetsBundle } from '@shared/models/widgets-bundle.model';
export declare class WidgetsBundleTabsComponent extends EntityTabsComponent<WidgetsBundle> {
    protected store: Store<AppState>;
    constructor(store: Store<AppState>);
    isTenantWidgetsBundle(): boolean;
    ngOnInit(): void;
}
