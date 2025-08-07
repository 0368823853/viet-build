import { EntityAutocompleteComponent } from "@shared/components/entity/entity-autocomplete.component";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { TranslateService } from "@ngx-translate/core";
import { EntityService } from "@core/http/entity.service";
import { UntypedFormBuilder } from "@angular/forms";
import { UserService } from "@core/http/user.service";
import { CustomerGroupsService } from "@core/http/customer-groups.service";
import { DeviceService } from "@core/http/device.service";
import { DashboardService } from "@core/http/dashboard.service";
import { Observable } from "rxjs";
import { BaseData } from "@shared/models/base-data";
import { EntityId } from "@shared/models/id/entity-id";
export declare class EntityInGroupAutocompleteComponent extends EntityAutocompleteComponent {
    protected store: Store<AppState>;
    translate: TranslateService;
    protected entityService: EntityService;
    protected fb: UntypedFormBuilder;
    protected userService: UserService;
    protected customerGroupService: CustomerGroupsService;
    protected deviceService: DeviceService;
    protected dashboardService: DashboardService;
    entityGroupValue: string;
    set entityGroupId(entityId: string);
    constructor(store: Store<AppState>, translate: TranslateService, entityService: EntityService, fb: UntypedFormBuilder, userService: UserService, customerGroupService: CustomerGroupsService, deviceService: DeviceService, dashboardService: DashboardService);
    fetchEntities(searchText?: string): Observable<Array<BaseData<EntityId>>>;
}
