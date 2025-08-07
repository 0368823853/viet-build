import { AfterViewInit, ComponentFactoryResolver, Injector } from '@angular/core';
import { AddEntityDialogComponent } from "@home/components/entity/add-entity-dialog.component";
import { MatStepper } from "@angular/material/stepper";
import { StepperSelectionEvent } from "@angular/cdk/stepper";
import { EntityType } from "../../../../shared/models/entity-type.models";
import { UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { Router } from "@angular/router";
import { MatDialogRef } from "@angular/material/dialog";
import { BaseData, HasId } from "@shared/models/base-data";
import { ErrorStateMatcher } from "@angular/material/core";
import { CustomerService } from "@core/http/customer.service";
import { EntityTableConfig } from "@home/models/entity/entities-table-config.models";
import { EntityGroupInfo } from "@shared/models/entity-group.models";
import { SolutionTemplateService } from "@core/http/solution-template.service";
/**
 * Bkav HienDTk: them interface
 */
export interface AddEntityOwnerAndGroupDialogData<T extends BaseData<HasId>> {
    entitiesTableConfig: EntityTableConfig<T>;
    entityType: EntityType;
    group?: EntityGroupInfo;
    ownerId?: T;
    solutionId?: string;
}
export declare class AddEntityOwnerAndGroupDialogComponent extends AddEntityDialogComponent implements AfterViewInit {
    protected store: Store<AppState>;
    protected router: Router;
    data: AddEntityOwnerAndGroupDialogData<BaseData<HasId>>;
    dialogRef: MatDialogRef<AddEntityOwnerAndGroupDialogComponent, BaseData<HasId>>;
    componentFactoryResolver: ComponentFactoryResolver;
    injector: Injector;
    errorStateMatcher: ErrorStateMatcher;
    private fb;
    private customerService;
    private solutionService;
    addCustomerStepper: MatStepper;
    selectedIndex: number;
    showNext: boolean;
    ownerAndGroupFormGroup: UntypedFormGroup;
    entityType: typeof EntityType;
    childOwnerGroup: any;
    constructor(store: Store<AppState>, router: Router, data: AddEntityOwnerAndGroupDialogData<BaseData<HasId>>, dialogRef: MatDialogRef<AddEntityOwnerAndGroupDialogComponent, BaseData<HasId>>, componentFactoryResolver: ComponentFactoryResolver, injector: Injector, errorStateMatcher: ErrorStateMatcher, fb: UntypedFormBuilder, customerService: CustomerService, solutionService: SolutionTemplateService);
    ngOnInit(): void;
    ngAfterViewInit(): void;
    previousStep(): void;
    nextStep(): void;
    changeStep($event: StepperSelectionEvent): void;
    /**
     * index max cua step
     */
    get maxStepperIndex(): number;
    getFormLabel(index: number): string;
    /**
     * Bkav HienDTk: click nut add o dialog them moi customer
     */
    add(): void;
    protected readonly EntityType: typeof EntityType;
    /**
     * Bkav HienDTk: them ham check co owner default hay khong IOTT-314
     */
    isDefaultOwner(): boolean;
}
