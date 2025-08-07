import { EntityTableHeaderComponent } from "@home/components/entity/entity-table-header.component";
import { User } from "@shared/models/user.model";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { BkavUsersInGroupTableConfigResolver } from "@home/pages/bkav-user/bkav-user-in-group-table-config.resolver";
import { UserGroupTableConfigResolver } from "@home/pages/bkav-user/user-group-table-config.resolver";
import { EntityGroupsService } from "@core/http/entity-groups.service";
export declare class UserInGroupTableHeaderComponent extends EntityTableHeaderComponent<User> {
    protected store: Store<AppState>;
    private entityGroupService;
    private usersInGroupTableConfigResolver;
    private groupTableConfigResolver;
    constructor(store: Store<AppState>, entityGroupService: EntityGroupsService, usersInGroupTableConfigResolver: BkavUsersInGroupTableConfigResolver, groupTableConfigResolver: UserGroupTableConfigResolver);
    openGroupDetail($event: Event): void;
}
