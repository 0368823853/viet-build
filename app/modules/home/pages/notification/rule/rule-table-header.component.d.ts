import { EntityTableHeaderComponent } from '@home/components/entity/entity-table-header.component';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { NotificationRule } from '@shared/models/notification.models';
export declare class RuleTableHeaderComponent extends EntityTableHeaderComponent<NotificationRule> {
    protected store: Store<AppState>;
    constructor(store: Store<AppState>);
    createTarget($event: Event): void;
}
