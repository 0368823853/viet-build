import { ActivatedRouteSnapshot, Resolve, Router } from "@angular/router";
import { EntityTableConfig } from "@home/models/entity/entities-table-config.models";
import { AbstractIntegrationsModels, IntegrationsModels } from "@shared/models/integrations.models";
import { HomeDialogsService } from "@home/dialogs/home-dialogs.service";
import { TranslateService } from "@ngx-translate/core";
import { DatePipe } from "@angular/common";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { IntegrationsService } from "@core/http/integrations.service";
import { MatDialog } from "@angular/material/dialog";
import { Observable } from "rxjs";
import { EntityAction } from "@home/models/entity/entity-component.models";
import { BreakpointObserver } from "@angular/cdk/layout";
/**
 * Create by HienDTk on 25/05/2023: BKAV_FE_11
 */
export declare class IntegrationsTableConfigResolver implements Resolve<EntityTableConfig<AbstractIntegrationsModels>> {
    private integrationsService;
    private homeDialogs;
    private translate;
    private datePipe;
    private router;
    private store;
    private dialog;
    private breakpointObserver;
    private readonly config;
    solutionId: string;
    constructor(integrationsService: IntegrationsService, homeDialogs: HomeDialogsService, translate: TranslateService, datePipe: DatePipe, router: Router, store: Store<AppState>, dialog: MatDialog, breakpointObserver: BreakpointObserver);
    resolve(route: ActivatedRouteSnapshot): EntityTableConfig<AbstractIntegrationsModels>;
    /**
     * HienDTk: vẽ màu background và set text cho cột status
     * @param device
     * @private
     */
    private integrationStatus;
    /**
     * HienDTk: định nghĩa màu text và font chữ của cột status
     * @param device
     * @private
     */
    private integrationsStatusStyle;
    /**
     * Bkav HienDTk: hien thi dialog add integration
     */
    addIntegrations(): Observable<IntegrationsModels>;
    /**
     * HienDTk: tinh nang debug mode (IOTT-192)
     * @param integration
     * @param $event
     */
    debugModeIntegration(integration: AbstractIntegrationsModels, $event: any): void;
    private openIntegration;
    onConverterAction(action: EntityAction<AbstractIntegrationsModels>, config: EntityTableConfig<AbstractIntegrationsModels>): boolean;
}
