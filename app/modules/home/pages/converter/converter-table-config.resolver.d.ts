import { ActivatedRouteSnapshot, Resolve, Router } from '@angular/router';
import { EntityTableConfig } from '@home/models/entity/entities-table-config.models';
import { TranslateService } from '@ngx-translate/core';
import { DatePipe } from '@angular/common';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { HomeDialogsService } from '@home/dialogs/home-dialogs.service';
import { ConvertersModels } from '@app/shared/models/converters.models';
import { ConvertersService } from '@app/core/http/converters.service';
import { EntityAction } from '../../models/entity/entity-component.models';
import { MatDialog } from '@angular/material/dialog';
import { ImportExportService } from "@shared/import-export/import-export.service";
/**
 * BKAV_FE_12
 */
export declare class ConvertersTableConfigResolver implements Resolve<EntityTableConfig<ConvertersModels>> {
    private converterService;
    private homeDialogs;
    private translate;
    private datePipe;
    private router;
    private store;
    private dialog;
    protected importExport: ImportExportService;
    readonly config: EntityTableConfig<ConvertersModels>;
    private solutionId;
    constructor(converterService: ConvertersService, homeDialogs: HomeDialogsService, translate: TranslateService, datePipe: DatePipe, router: Router, store: Store<AppState>, dialog: MatDialog, importExport: ImportExportService);
    resolve(route: ActivatedRouteSnapshot): EntityTableConfig<ConvertersModels>;
    showAddConverterDialog(): void;
    private openConverter;
    onConverterAction(action: EntityAction<ConvertersModels>, config: EntityTableConfig<ConvertersModels>): boolean;
    exportConverter($event: Event, converter: ConvertersModels): void;
}
