import { ActivatedRouteSnapshot, Resolve, Router, RouterStateSnapshot } from "@angular/router";
import { EntityTableConfig } from "@home/models/entity/entities-table-config.models";
import { EntityGroupModels } from "@shared/models/entity-group.models";
import { Observable } from "rxjs";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { TranslateService } from "@ngx-translate/core";
import { DatePipe } from "@angular/common";
import { EntityGroupsService } from "@core/http/entity-groups.service";
import { MatDialog } from "@angular/material/dialog";
import { DialogService } from "@core/services/dialog.service";
/**
 * Create by HienDTk on 13/03/2024
 * Resolver hien thi list entityGroup trong solution - IOTT-1349
 */
export declare class EntityGroupConfigResolver implements Resolve<EntityTableConfig<EntityGroupModels>> {
    protected store: Store<AppState>;
    private translate;
    private datePipe;
    private entityGroupService;
    private router;
    private dialog;
    private dialogService;
    private readonly config;
    private solutionId;
    constructor(store: Store<AppState>, translate: TranslateService, datePipe: DatePipe, entityGroupService: EntityGroupsService, router: Router, dialog: MatDialog, dialogService: DialogService);
    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<EntityTableConfig<EntityGroupModels>> | Promise<EntityTableConfig<EntityGroupModels>> | EntityTableConfig<EntityGroupModels>;
    /**
     * Bkav HienDTk: add entity group - IOTT-1410
     */
    addEntityGroup(): Observable<EntityGroupModels>;
}
