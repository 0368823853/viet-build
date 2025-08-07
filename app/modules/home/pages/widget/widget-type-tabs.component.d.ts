import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { EntityTabsComponent } from '../../components/entity/entity-tabs.component';
import { WidgetTypeDetails } from '@shared/models/widget.models';
export declare class WidgetTypeTabsComponent extends EntityTabsComponent<WidgetTypeDetails> {
    protected store: Store<AppState>;
    constructor(store: Store<AppState>);
    isTenantWidgetType(): boolean;
    ngOnInit(): void;
}
