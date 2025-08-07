import { AfterViewInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { DialogComponent } from '@app/shared/components/dialog.component';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { Router } from '@angular/router';
import { ConvertersModels, ConverterType } from "@shared/models/converters.models";
import { ConvertersService } from "@core/http/converters.service";
import { BaseData, HasId } from "@shared/models/base-data";
import { EntityTableConfig } from "@home/models/entity/entities-table-config.models";
import { EntityId } from "@shared/models/id/entity-id";
export interface AddConverterData<T extends BaseData<HasId>> {
    entitiesTableConfig?: EntityTableConfig<T>;
    solutionId?: string;
    converter?: ConvertersModels;
}
/**
 * HoanNTh: BKAV_FE_12: IOTT-195 dialog them 1 data converter
 */
export declare class ConvertersWizardDialogComponent extends DialogComponent<ConvertersWizardDialogComponent, /*boolean*/ ConvertersModels> implements AfterViewInit {
    protected store: Store<AppState>;
    protected router: Router;
    data: AddConverterData<BaseData<EntityId>>;
    dialogRef: MatDialogRef<ConvertersWizardDialogComponent, /*boolean*/ ConvertersModels>;
    private fb;
    private dialog;
    private converterService;
    converter: ConvertersModels;
    childConvertersFormComponent: any;
    converterWizardFormGroup: UntypedFormGroup;
    types: ConverterType[];
    converterType: typeof ConverterType;
    typeUplink: boolean;
    ngAfterViewInit(): void;
    constructor(store: Store<AppState>, router: Router, data: AddConverterData<BaseData<EntityId>>, dialogRef: MatDialogRef<ConvertersWizardDialogComponent, /*boolean*/ ConvertersModels>, //HuyenDTTk: #IOTP-89: EditMode:
    fb: UntypedFormBuilder, dialog: MatDialog, converterService: ConvertersService);
    cancel(): void;
    add(): void;
    testScript(): void;
    invalid(): boolean;
}
