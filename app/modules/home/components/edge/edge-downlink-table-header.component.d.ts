import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { EntityTableHeaderComponent } from '../../components/entity/entity-table-header.component';
import { EdgeEvent } from '@shared/models/edge.models';
import { EdgeDownlinkTableConfig } from '@home/components/edge/edge-downlink-table-config';
export declare class EdgeDownlinkTableHeaderComponent extends EntityTableHeaderComponent<EdgeEvent> {
    protected store: Store<AppState>;
    get eventTableConfig(): EdgeDownlinkTableConfig;
    constructor(store: Store<AppState>);
}
