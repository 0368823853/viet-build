import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { EntityTabsComponent } from '../../components/entity/entity-tabs.component';
import { TenantProfile } from '@shared/models/tenant.model';
export declare class TenantProfileTabsComponent extends EntityTabsComponent<TenantProfile> {
    protected store: Store<AppState>;
    constructor(store: Store<AppState>);
    ngOnInit(): void;
}
