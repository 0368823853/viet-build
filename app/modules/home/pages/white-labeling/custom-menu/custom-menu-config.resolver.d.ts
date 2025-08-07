import { ActivatedRouteSnapshot, Resolve, Router, RouterStateSnapshot } from '@angular/router';
import { Observable } from 'rxjs';
import { CellActionDescriptor, EntityTableColumn, EntityTableConfig } from "@home/models/entity/entities-table-config.models";
import { DatePipe } from "@angular/common";
import { CustomMenu } from "@shared/models/custom-menu.model";
import { Customer } from "@shared/models/customer.model";
import { TranslateService } from "@ngx-translate/core";
import { CustomMenuService } from "@core/http/custom-menu.service";
import { BroadcastService } from "@core/services/broadcast.service";
import { MatDialog } from "@angular/material/dialog";
import { AppState, MenuService } from '@app/core/public-api';
import { Store } from "@ngrx/store";
import { UserPermissionsService } from "@core/http/user-permissions.service";
/**
 * Create by ThieuNN on 12/05/2025
 * BKAV_FE_19, IOTT-2915: Làm giao diện
 */
export declare class CustomMenuConfigResolver implements Resolve<EntityTableConfig<CustomMenu>> {
    protected store: Store<AppState>;
    protected datePipe: DatePipe;
    protected translate: TranslateService;
    protected customMenuService: CustomMenuService;
    private broadcast;
    private router;
    private dialog;
    private menuService;
    protected userPermissionService: UserPermissionsService;
    protected readonly config: EntityTableConfig<CustomMenu>;
    authUser: any;
    constructor(store: Store<AppState>, datePipe: DatePipe, translate: TranslateService, customMenuService: CustomMenuService, broadcast: BroadcastService, router: Router, // Bkav ThieuNN: [White lable - custom menu] IOTT-3066 tạo giao diện cho config menu
    dialog: MatDialog, // Bkav ThieuNN: [White lable - custom menu] IOTT-3066 tạo giao diện cho config menu
    menuService: MenuService, // Bkav TienPVd: BKAV_FE_19, IOTT-3070: thêm
    userPermissionService: UserPermissionsService);
    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<EntityTableConfig<CustomMenu>> | EntityTableConfig<CustomMenu>;
    setTableTitle(customer?: Customer): void;
    configureColumns(): Array<EntityTableColumn<CustomMenu>>;
    configureCellActions(customMenuScope: string): Array<CellActionDescriptor<CustomMenu>>;
    openMenuConfig($event: Event, customMenu: CustomMenu, config: EntityTableConfig<CustomMenu>): void;
    manageAssignee($event: Event, customMenu: CustomMenu): void;
    getEditName(customMenu: CustomMenu): string;
    openEditName($event: Event, customMenu: CustomMenu): void;
}
export declare const editName: () => string;
