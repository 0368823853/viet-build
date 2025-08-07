import { EntityTableHeaderComponent } from '@home/components/entity/entity-table-header.component';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { DomainInfo } from '@shared/models/oauth2.models';
export declare class DomainTableHeaderComponent extends EntityTableHeaderComponent<DomainInfo> {
    protected store: Store<AppState>;
    constructor(store: Store<AppState>);
}
