import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { EntityTableHeaderComponent } from '../../components/entity/entity-table-header.component';
import { EntityType } from '@shared/models/entity-type.models';
import { EntityViewInfo } from '@app/shared/models/entity-view.models';
export declare class EntityViewTableHeaderComponent extends EntityTableHeaderComponent<EntityViewInfo> {
    protected store: Store<AppState>;
    entityType: typeof EntityType;
    constructor(store: Store<AppState>);
    entityViewTypeChanged(entityViewType: string): void;
}
