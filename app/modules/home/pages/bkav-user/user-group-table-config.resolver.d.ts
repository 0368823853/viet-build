import { ActivatedRouteSnapshot, Resolve, Router } from "@angular/router";
import { EntityTableConfig } from "@home/models/entity/entities-table-config.models";
import { EntityGroupModels } from "@shared/models/entity-group.models";
import { Observable } from "rxjs";
import { TranslateService } from "@ngx-translate/core";
import { DatePipe } from "@angular/common";
import { UserService } from "@core/http/user.service";
import { EntityGroupsService } from "@core/http/entity-groups.service";
import { EntityAction } from "@home/models/entity/entity-component.models";
import { MatDialog } from "@angular/material/dialog";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { CustomerService } from "@core/http/customer.service";
import { Customer } from "@shared/models/customer.model";
/**
 * Bkav PhucDVb:
 */
export declare class UserGroupTableConfigResolver implements Resolve<EntityTableConfig<EntityGroupModels>> {
    protected store: Store<AppState>;
    private translate;
    private datePipe;
    private userService;
    private customerService;
    private router;
    private entityGroupService;
    private dialog;
    readonly config: EntityTableConfig<EntityGroupModels>;
    customerId: string;
    customer: Customer;
    constructor(store: Store<AppState>, translate: TranslateService, datePipe: DatePipe, userService: UserService, customerService: CustomerService, router: Router, entityGroupService: EntityGroupsService, dialog: MatDialog);
    resolve(route: ActivatedRouteSnapshot): Observable<EntityTableConfig<EntityGroupModels>>;
    onUserGroupAction(action: EntityAction<EntityGroupModels>): boolean;
    openGroup($event: Event, entity: EntityGroupModels): void;
    addUserGroup(): Observable<EntityGroupModels>;
}
