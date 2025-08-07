import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { EntityTableHeaderComponent } from "@home/components/entity/entity-table-header.component";
import { User } from "@shared/models/user.model";
import { BkavUsersTableConfigResolver } from "@home/pages/bkav-user/bkav-users-table-config.resolver";
/**
 * Bkav PhucDVb:
 */
export declare class AllUserTableHeaderComponent extends EntityTableHeaderComponent<User> {
    protected store: Store<AppState>;
    private resolver;
    constructor(store: Store<AppState>, resolver: BkavUsersTableConfigResolver);
    includeCustomerChange(include: boolean): void;
}
