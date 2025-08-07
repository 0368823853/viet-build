import { Resolve, Router } from "@angular/router";
import { CellActionDescriptor, EntityTableConfig } from "@home/models/entity/entities-table-config.models";
import { TranslateService } from "@ngx-translate/core";
import { SolutionTemplateModels } from "@shared/models/solution-template.models";
import { SolutionTemplateService } from "@core/http/solution-template.service";
import { EntityAction } from "@home/models/entity/entity-component.models";
import { DatePipe } from "@angular/common";
import { AttributeService } from "@core/http/attribute.service";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { TenantId } from "@shared/models/id/tenant-id";
import { ImportExportService } from "@shared/import-export/import-export.service";
import { MatDialog } from "@angular/material/dialog";
import { EntityId } from "@shared/models/id/entity-id";
/**
 * Create by HoanNTh 31.10.2023
 * config hien thi solution table
 */
export declare class SolutionTemplateTableConfigResolver implements Resolve<EntityTableConfig<SolutionTemplateModels>> {
    private solutionService;
    private translate;
    private router;
    private datePipe;
    private attributeService;
    protected store: Store<AppState>;
    protected importExport: ImportExportService;
    private dialog;
    private readonly config;
    private attributeTenant;
    constructor(solutionService: SolutionTemplateService, translate: TranslateService, router: Router, datePipe: DatePipe, attributeService: AttributeService, store: Store<AppState>, importExport: ImportExportService, //Bkav HuyenDTTk: IOTT-2565, BKAV_FE_8: Thêm
    dialog: MatDialog);
    resolve(): EntityTableConfig<SolutionTemplateModels>;
    configureCellActions(tenantId: TenantId): Array<CellActionDescriptor<SolutionTemplateModels>>;
    /**
     * Bkav HienDTk: bat su kien cho solution -   IOTT-1349
     * @param action
     */
    onSolutionAction(action: EntityAction<SolutionTemplateModels>): boolean;
    /**
     * Bkav HienDTk: mo de trang entity group cua solution IOTT-1349
     * @param $event
     * @param entity
     */
    openEntityGroup($event: Event, entity: SolutionTemplateModels): void;
    /**
     * Bkav HienDTk: mo dashboard cua solution - IOTT-1345
     * @param $event
     * @param entity
     */
    openDashboard($event: Event, entity: SolutionTemplateModels): void;
    /**
     * Bkav HienDTk: mo rule chain cua solution - IOTT-1346
     * @param $event
     * @param entity
     */
    openRuleChain($event: Event, entity: SolutionTemplateModels): void;
    /**
     * Bkav HienDTk: mo device profile cua solution - IOTT-1395
     * @param $event
     * @param entity
     */
    openOject($event: Event, entity: SolutionTemplateModels): void;
    /**
     * Bkav HienDTk: save solution - IOTT-1429
     * @param solution
     */
    saveSolution(solution: SolutionTemplateModels): import("rxjs").Observable<SolutionTemplateModels>;
    /**
     * Bkav HienDTk: mo integrations
     * @param $event
     * @param entity
     */
    openIntegrations($event: Event, entity: SolutionTemplateModels): void;
    /**
     * Bkav HienDTk: mo converter cua solution IOTT-1437
     * @param $event
     * @param entity
     */
    openConverters($event: Event, entity: SolutionTemplateModels): void;
    /**
     * Bkav HienDTk: mo widget bundles cua solution - IOTT-1439
     * @param $event
     * @param entity
     */
    openWidgetBundles($event: Event, entity: SolutionTemplateModels): void;
    /**
     * Bkav HienDTk: export solution - IOTT-1441
     * @param $event
     * @param entity
     */
    exportSolution($event: Event, entity: SolutionTemplateModels): void;
    /**
     * Bkav HienDTk: mo role cua solution IOTT-1458
     * @param $event
     * @param entity
     */
    openRole($event: Event, entity: SolutionTemplateModels): void;
    addSolution(): void;
    getTenantAttribute(tenantId: EntityId): void;
    isSystemSolution(solution: SolutionTemplateModels): boolean;
    formatSolutionName(entityName: string, suffix?: string): string;
    isSolutionInstalled(entity: SolutionTemplateModels, checkInstalled: boolean): boolean;
}
