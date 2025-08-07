import { AfterViewInit } from '@angular/core';
import { FormArray, UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { DialogComponent } from "@shared/components/dialog.component";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { Router } from "@angular/router";
import { MatDialogRef } from "@angular/material/dialog";
import { MatStepper, StepperOrientation } from "@angular/material/stepper";
import { StepperSelectionEvent } from "@angular/cdk/stepper";
import { Observable } from "rxjs";
import { BreakpointObserver } from "@angular/cdk/layout";
import { EntityType } from "../../../../shared/models/entity-type.models";
import { BaseData, HasId } from "@shared/models/base-data";
import { TranslateService } from "@ngx-translate/core";
import { EntityId } from "@shared/models/id/entity-id";
import { ConverterType } from "@shared/models/converters.models";
import { ConvertersService } from "@core/http/converters.service";
import { IntegrationsService } from "@core/http/integrations.service";
import { EntityTableConfig } from "@home/models/entity/entities-table-config.models";
import { MatRadioChange } from "@angular/material/radio";
export interface AddIntegrationData<T extends BaseData<HasId>> {
    entitiesTableConfig: EntityTableConfig<T>;
    solutionId?: string;
}
export interface IntegrationType {
    name: string;
    description: string;
}
export interface HeaderFilter {
    header: string;
    value: string;
}
export declare class AddIntegrationDialogComponent extends DialogComponent<AddIntegrationDialogComponent, boolean> implements AfterViewInit {
    protected store: Store<AppState>;
    protected router: Router;
    dialogRef: MatDialogRef<AddIntegrationDialogComponent, boolean>;
    private fb;
    private breakpointObserver;
    private translate;
    private converterService;
    private integrationService;
    data: AddIntegrationData<BaseData<EntityId>>;
    addIntegrationStepper: MatStepper;
    selectedIndex: number;
    showNext: boolean;
    labelPosition: MatStepper['labelPosition'];
    basicSettingFormGroup: UntypedFormGroup;
    integrationUplinkFormGroup: UntypedFormGroup;
    integrationDownlinkFormGroup: UntypedFormGroup;
    integrationConnectFormGroup: UntypedFormGroup;
    converterFormGroupIntegration: UntypedFormGroup;
    converterDownlinkFormGroupIntegration: UntypedFormGroup;
    isChecked: boolean;
    stepperLabelPosition: Observable<'bottom' | 'bottom'>;
    stepperOrientation: Observable<StepperOrientation>;
    entityType: typeof EntityType;
    integrationTypes: Array<IntegrationType>;
    integrationType: IntegrationType;
    disabled: boolean;
    headersFilter: Array<HeaderFilter>;
    integrationKey: string;
    converterDownlink: EntityId;
    converterUplink: EntityId;
    typeUplink: boolean;
    converter: typeof ConverterType;
    childConvertersFormComponent: any;
    childConvertersDownlinkFormComponent: any;
    isAddIntegration: boolean;
    ngAfterViewInit(): void;
    constructor(store: Store<AppState>, router: Router, dialogRef: MatDialogRef<AddIntegrationDialogComponent, boolean>, fb: UntypedFormBuilder, breakpointObserver: BreakpointObserver, translate: TranslateService, converterService: ConvertersService, integrationService: IntegrationsService, data: AddIntegrationData<BaseData<EntityId>>);
    get headersFilterArray(): FormArray;
    /**
     * Bkav HienDTk: chi hien thi ten chu khong hien thi description khi click
     * @param integration
     */
    displayIntegrationType(integration?: BaseData<EntityId>): string | undefined;
    /**
     * click dong dialog
     */
    cancel(): void;
    previousStep(): void;
    nextStep(): void;
    /**
     * Bkav HienDTk: click vao nut add
     */
    add(): void;
    /**
     * Bkav HienDTk: sinh key integration
     */
    generateIntegrationKey(): string;
    /**
     * Bkav HienDTk: sinh key secret
     */
    generateIntegrationSecret(): string;
    /**
     * khi step thay doi
     * @param $event
     */
    changeStep($event: StepperSelectionEvent): void;
    /**
     * index max cua step
     */
    get maxStepperIndex(): number;
    clear(): void;
    copy(isKey: boolean): void;
    /**
     * Bkav HienDTk: tao integration
     * @private
     */
    private createIntegration;
    /**
     * Bkav HienDTk: tao converter uplink
     * @private
     */
    private createConverterUplink;
    /**
     * Bkav HienDTk: tao converter downlink
     * @private
     */
    private createConverterdownlink;
    /**
     * Bkav HienDTk: lay du lieu uplink tu component IntegrationUplinkAutocompleteComponent
     * @param integration
     */
    getDataUplink(converterDownlink: BaseData<EntityId>): void;
    /**
     * Bkav HienDTk: lay du lieu downlink tu component IntegrationDownlinkAutocompleteComponent
     * @param integration
     */
    getDataDownlink(converterUplink: BaseData<EntityId>): void;
    deleteHeader(i: number): void;
    addHeaderFilter(): void;
    /**
     * Bkav HienDTk: them
     * @param index
     */
    getFormLabel(index: number): string;
    onChangeUplinkRadioSelection(event: MatRadioChange): void;
    createNameForUplinkConverter(name: string): void;
}
