import { ChangeDetectorRef, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { EntityGroupsService } from '@app/core/http/entity-groups.service';
import { SchedulerEventService } from '@app/core/http/scheduler-event.service';
import { AppState } from '@app/core/public-api';
import { RepeatType, SchedulerEventType } from '@app/shared/models/scheduler-event.models';
import { DialogComponent } from '@app/shared/public-api';
import { Store } from '@ngrx/store';
import { TranslateService } from '@ngx-translate/core';
export interface SaveSchedulerEventDialogData {
    isAdd: boolean;
    schedulerEventId: string;
}
/**
 * Created by TienPVd on 02/07/2025
 * BKAV_FE_24, IOTT-3301: Component để thêm mới/ chỉnh sửa scheduler event
 */
export declare class SaveSchedulerEventDialogComponent extends DialogComponent<SaveSchedulerEventDialogComponent, boolean> implements OnInit {
    protected store: Store<AppState>;
    protected router: Router;
    protected dialogRef: MatDialogRef<SaveSchedulerEventDialogComponent, boolean>;
    data: SaveSchedulerEventDialogData;
    private schedulerEventService;
    private fb;
    private translate;
    private entityGroupsService;
    private cdr;
    schedulerEventFormGroup: FormGroup;
    minDateValue: Date;
    maxDateValue: Date;
    readonly RepeatType: typeof RepeatType;
    readonly SchedulerEventType: typeof SchedulerEventType;
    readonly repeatTypeOptions: {
        value: string;
        label: any;
    }[];
    readonly timeUnitOptions: {
        value: string;
        label: any;
    }[];
    readonly dayOfWeekOptions: {
        value: number;
        label: any;
        toolTip: any;
    }[];
    constructor(store: Store<AppState>, router: Router, dialogRef: MatDialogRef<SaveSchedulerEventDialogComponent, boolean>, data: SaveSchedulerEventDialogData, schedulerEventService: SchedulerEventService, fb: FormBuilder, translate: TranslateService, entityGroupsService: EntityGroupsService, cdr: ChangeDetectorRef);
    ngOnInit(): void;
    saveSchedulerEvent($event: Event): void;
    updateType(type: string): void;
    cancel(): void;
    get enableRepeat(): boolean;
    get type(): SchedulerEventType;
    get repeatType(): RepeatType;
    private updateFormBasedOnRepeatType;
    private updateFormBasedOnEnableRepeat;
    private updateFormBasedOnAction;
}
