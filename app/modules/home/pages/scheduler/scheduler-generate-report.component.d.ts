import { AfterViewInit, OnInit } from '@angular/core';
import { AbstractControl, ControlValueAccessor, FormBuilder, FormGroup, ValidationErrors, Validator } from '@angular/forms';
import { ReportType } from '@app/shared/models/scheduler-event.models';
import { EntityType } from '@app/shared/public-api';
import { TranslateService } from '@ngx-translate/core';
/**
 * Created by TienPVd on 10/07/2025
 * BKAV_FE_24, IOTT-3301: Component scheduler configuration cho type generate report
 */
export declare class SchedulerGenerateReportComponent implements ControlValueAccessor, OnInit, Validator, AfterViewInit {
    private fb;
    private translate;
    configurationFormGroup: FormGroup;
    disabled: boolean;
    readonly entityType: typeof EntityType;
    reportTypes: ReportType[];
    private onChangeCallback;
    private onTouchedCallback;
    constructor(fb: FormBuilder, translate: TranslateService);
    ngOnInit(): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    writeValue(newValue: any): void;
    validate(control: AbstractControl): ValidationErrors | null;
    ngAfterViewInit(): void;
    private updateTimewindowControl;
    private updateUserIdControl;
    private updateSendEmailControls;
    private updateAllConditionalControls;
}
