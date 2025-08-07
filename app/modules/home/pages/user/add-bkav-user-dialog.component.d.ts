import { AfterViewInit } from '@angular/core';
import { AddUserDialogComponent } from "@home/pages/user/add-user-dialog.component";
import { MatStepper } from "@angular/material/stepper";
import { StepperSelectionEvent } from "@angular/cdk/stepper";
import { EntityType } from "@shared/models/entity-type.models";
/**
 * Create by HienDTk on 28/06/2023
 * Dialog add user (IOTT-231)
 */
export declare class AddBkavUserDialogComponent extends AddUserDialogComponent implements AfterViewInit {
    protected readonly EntityType: typeof EntityType;
    addUserStepper: MatStepper;
    selectedIndex: number;
    showNext: boolean;
    childOwnerGroup: any;
    previousStep(): void;
    nextStep(): void;
    ngAfterViewInit(): void;
    getFormLabel(index: number): string;
    /**
     * index max cua step
     */
    get maxStepperIndex(): number;
    changeStep($event: StepperSelectionEvent): void;
    /**
     * Bkav HienDTk: click add  user
     */
    add(): void;
    /**
     * Bkav HienDTk: check xem co default owner hay khong IOTT-314
     */
    isDefaultOwner(): boolean;
}
