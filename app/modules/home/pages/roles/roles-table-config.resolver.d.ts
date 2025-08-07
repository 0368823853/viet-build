import { ActivatedRouteSnapshot, Resolve, Router } from "@angular/router";
import { EntityTableConfig } from "@home/models/entity/entities-table-config.models";
import { RolesModels } from "@shared/models/roles.models";
import { HomeDialogsService } from "@home/dialogs/home-dialogs.service";
import { TranslateService } from "@ngx-translate/core";
import { DatePipe } from "@angular/common";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { MatDialog } from "@angular/material/dialog";
import { RoleService } from "@core/http/role.service";
import { UserPermissionsService } from "@core/http/user-permissions.service";
/**
 * Create by HienDTk on 22/12/2023
 */
export declare class RolesTableConfigResolver implements Resolve<EntityTableConfig<RolesModels>> {
    private roleService;
    private homeDialogs;
    private translate;
    private datePipe;
    private router;
    private store;
    private dialog;
    private userPermissionService;
    private readonly config;
    private solutionId;
    constructor(roleService: RoleService, homeDialogs: HomeDialogsService, translate: TranslateService, datePipe: DatePipe, router: Router, store: Store<AppState>, dialog: MatDialog, userPermissionService: UserPermissionsService);
    resolve(route: ActivatedRouteSnapshot): EntityTableConfig<RolesModels>;
    /**
     * Bkav HienDTk: hien thi dialog add role - IOTT-903
     */
    addRole(): import("rxjs").Subscription;
    checkDeleteRole(): boolean;
}
