import { OnInit } from '@angular/core';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, FormGroupDirective, NgForm } from '@angular/forms';
import { DeviceService } from '@core/http/device.service';
import { EntityType } from '@shared/models/entity-type.models';
import { AssetService } from '@core/http/asset.service';
import { EntityViewService } from '@core/http/entity-view.service';
import { DashboardService } from '@core/http/dashboard.service';
import { DialogComponent } from '@shared/components/dialog.component';
import { Router } from '@angular/router';
import { EdgeService } from '@core/http/edge.service';
export interface AddEntitiesToCustomerDialogData {
    customerId: string;
    entityType: EntityType;
}
export declare class AddEntitiesToCustomerDialogComponent extends DialogComponent<AddEntitiesToCustomerDialogComponent, boolean> implements OnInit, ErrorStateMatcher {
    protected store: Store<AppState>;
    protected router: Router;
    data: AddEntitiesToCustomerDialogData;
    private deviceService;
    private assetService;
    private edgeService;
    private entityViewService;
    private dashboardService;
    private errorStateMatcher;
    dialogRef: MatDialogRef<AddEntitiesToCustomerDialogComponent, boolean>;
    fb: UntypedFormBuilder;
    addEntitiesToCustomerFormGroup: UntypedFormGroup;
    submitted: boolean;
    entityType: EntityType;
    assignToCustomerTitle: string;
    assignToCustomerText: string;
    constructor(store: Store<AppState>, router: Router, data: AddEntitiesToCustomerDialogData, deviceService: DeviceService, assetService: AssetService, edgeService: EdgeService, entityViewService: EntityViewService, dashboardService: DashboardService, errorStateMatcher: ErrorStateMatcher, dialogRef: MatDialogRef<AddEntitiesToCustomerDialogComponent, boolean>, fb: UntypedFormBuilder);
    ngOnInit(): void;
    isErrorState(control: UntypedFormControl | null, form: FormGroupDirective | NgForm | null): boolean;
    cancel(): void;
    assign(): void;
    private getAssignToCustomerTask;
}
