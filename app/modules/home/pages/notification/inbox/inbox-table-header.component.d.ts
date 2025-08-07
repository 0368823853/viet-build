import { EntityTableHeaderComponent } from '@home/components/entity/entity-table-header.component';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { Notification } from '@shared/models/notification.models';
export declare class InboxTableHeaderComponent extends EntityTableHeaderComponent<Notification> {
    protected store: Store<AppState>;
    constructor(store: Store<AppState>);
    changeUnreadOnly(unreadOnly: boolean): void;
}
