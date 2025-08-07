import { DialogComponent } from "@shared/components/dialog.component";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { Router } from "@angular/router";
import { MatDialogRef } from "@angular/material/dialog";
import { FormBuilder, UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { MatStepper } from "@angular/material/stepper";
import { EntityType } from "../../../../../shared/models/entity-type.models";
import { EntityGroupsService } from "@core/http/entity-groups.service";
import { StepperSelectionEvent } from "@angular/cdk/stepper";
import { EntityGroupModels, entityGroupType } from "@shared/models/entity-group.models";
import { EntityTableConfig } from "@home/models/entity/entities-table-config.models";
import { BaseData, HasId } from "@shared/models/base-data";
import { EntityId } from "@shared/models/id/entity-id";
export interface AddEntityGroupData<T extends BaseData<HasId>> {
    entitiesTableConfig: EntityTableConfig<EntityGroupModels>;
    entityType: EntityType;
    owner?: T;
    isShowEntityGroupType?: boolean;
    solutionId?: string;
}
export declare class AddEntityGroupDialogComponent extends DialogComponent<AddEntityGroupDialogComponent, boolean> {
    protected store: Store<AppState>;
    protected router: Router;
    dialogRef: MatDialogRef<AddEntityGroupDialogComponent, boolean>;
    private _formBuilder;
    private fb;
    private entityGroupService;
    data: AddEntityGroupData<BaseData<EntityId>>;
    addGroupCustomerStepper: MatStepper;
    entityGroupSettingFormGroup: UntypedFormGroup;
    shareEntityCustomerGroupFormGroup: UntypedFormGroup;
    readonly entityGroupType: typeof entityGroupType;
    readonly entityGroupTypes: entityGroupType[];
    selectedIndex: number;
    showNext: boolean;
    entityType: typeof EntityType;
    childShareEntityGroup: any;
    constructor(store: Store<AppState>, router: Router, dialogRef: MatDialogRef<AddEntityGroupDialogComponent, boolean>, _formBuilder: FormBuilder, fb: UntypedFormBuilder, entityGroupService: EntityGroupsService, data: AddEntityGroupData<BaseData<EntityId>>);
    /**
     * click dong dialog
     */
    cancel(): void;
    /**
     * Bkav HienDTk: click previous step
     */
    previousStep(): void;
    /**
     * Bkav HienDTk: click next
     */
    nextStep(): void;
    getFormLabel(index: number): string;
    /**
     * Bkav HienDTk: click add
     */
    add(): void;
    /**
     * Bkav HienDTk: change step
     * @param $event
     */
    changeStep($event: StepperSelectionEvent): void;
    /**
     * index max cua step
     */
    get maxStepperIndex(): number;
}
