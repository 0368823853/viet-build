import { AfterViewInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { FormBuilder, FormGroup } from '@angular/forms';
import { DialogComponent } from '@shared/components/dialog.component';
import { Router } from '@angular/router';
import { Device, DeviceProfileInfo, DeviceTransportType } from '@shared/models/device.models';
import { MatStepper, StepperOrientation } from '@angular/material/stepper';
import { EntityType } from '@shared/models/entity-type.models';
import { Observable } from 'rxjs';
import { DeviceService } from '@core/http/device.service';
import { StepperSelectionEvent } from '@angular/cdk/stepper';
import { BreakpointObserver } from '@angular/cdk/layout';
import { EntityTableConfig } from "@home/models/entity/entities-table-config.models";
import { EntityGroupInfo } from "@shared/models/entity-group.models";
import { BaseData, HasId } from "@shared/models/base-data";
import { EntityId } from "@shared/models/id/entity-id";
export interface DeviceWizardDialogData<T extends BaseData<HasId>> {
    entitiesTableConfig: EntityTableConfig<T>;
    ownerId?: T;
    group?: EntityGroupInfo;
}
export declare class DeviceWizardDialogComponent extends DialogComponent<DeviceWizardDialogComponent, Device> implements AfterViewInit {
    protected store: Store<AppState>;
    protected router: Router;
    dialogRef: MatDialogRef<DeviceWizardDialogComponent, Device>;
    private deviceService;
    private breakpointObserver;
    private fb;
    data: DeviceWizardDialogData<BaseData<EntityId>>;
    addDeviceWizardStepper: MatStepper;
    stepperOrientation: Observable<StepperOrientation>;
    stepperLabelPosition: Observable<'bottom' | 'end'>;
    selectedIndex: number;
    credentialsOptionalStep: boolean;
    showNext: boolean;
    entityType: typeof EntityType;
    deviceWizardFormGroup: FormGroup;
    credentialsFormGroup: FormGroup;
    private currentDeviceProfileTransportType;
    constructor(store: Store<AppState>, router: Router, dialogRef: MatDialogRef<DeviceWizardDialogComponent, Device>, deviceService: DeviceService, breakpointObserver: BreakpointObserver, fb: FormBuilder, data: DeviceWizardDialogData<BaseData<EntityId>>);
    cancel(): void;
    previousStep(): void;
    nextStep(): void;
    getFormLabel(index: number): string;
    get maxStepperIndex(): number;
    add(): void;
    get deviceTransportType(): DeviceTransportType;
    deviceProfileChanged(deviceProfile: DeviceProfileInfo): void;
    private createDevice;
    allValid(): boolean;
    changeStep($event: StepperSelectionEvent): void;
    /**
     * ------------------------------------------------- Bkav ----------------------------------------------------------
     */
    childOwnerGroup: any;
    protected readonly EntityType: typeof EntityType;
    /**
     * Bkav HienDTk: them ham check co owner default hay khong IOTT-314
     */
    isDefaultOwner(): boolean;
    ngAfterViewInit(): void;
}
