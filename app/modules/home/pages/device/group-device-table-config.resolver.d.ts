import { ActivatedRouteSnapshot, Resolve, Router } from "@angular/router";
import { EntityTableConfig } from "@home/models/entity/entities-table-config.models";
import { EntityGroupModels } from "@shared/models/entity-group.models";
import { TranslateService } from "@ngx-translate/core";
import { DatePipe } from "@angular/common";
import { EntityGroupsService } from "@core/http/entity-groups.service";
import { MatDialog } from "@angular/material/dialog";
import { Observable } from "rxjs";
import { EntityAction } from "@home/models/entity/entity-component.models";
import { DeviceService } from "@core/http/device.service";
import { DialogService } from "@core/services/dialog.service";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { CustomerService } from "@core/http/customer.service";
import { Customer } from "@shared/models/customer.model";
/**
 * Create by HienDTk on 04/07/2023
 * resolver xu ly device group
 */
export declare class GroupDeviceTableConfigResolver implements Resolve<EntityTableConfig<EntityGroupModels>> {
    protected store: Store<AppState>;
    protected translate: TranslateService;
    private datePipe;
    protected entityGroupService: EntityGroupsService;
    private router;
    protected dialog: MatDialog;
    private deviceService;
    private dialogService;
    private customerService;
    protected readonly config: EntityTableConfig<EntityGroupModels>;
    customer: Customer;
    constructor(store: Store<AppState>, translate: TranslateService, datePipe: DatePipe, entityGroupService: EntityGroupsService, router: Router, dialog: MatDialog, deviceService: DeviceService, dialogService: DialogService, customerService: CustomerService);
    resolve(route: ActivatedRouteSnapshot): Observable<EntityTableConfig<EntityGroupModels>>;
    /**
     * Bkav HienDTk: dialog add group device
     */
    addGroup(): Observable<EntityGroupModels>;
    /**
     * Bkav HienDTk: click share entity group
     * @param $event
     * @param entity
     */
    shareEntityGroup($event: any, entity: EntityGroupModels): Observable<EntityGroupModels>;
    /**
     * Bkav HienDTk: bat cac action
     * @param action
     */
    onDeviceGroupAction(action: EntityAction<EntityGroupModels>): boolean;
    /**
     * Bkav HienDTk: tinh nang open detail page
     * @param $event
     * @param entity
     */
    openGroup($event: Event, entity: EntityGroupModels): void;
    /**
     * Bkav HienDTk: tinh nang make public
     * @param $event
     * @param entity
     */
    makePublic($event: Event, entity: EntityGroupModels): void;
    protected configEntitiesFetchFunction(customerId: any): void;
    protected configTableTitle(parentEntity: any): void;
}
