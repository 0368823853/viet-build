import { DialogComponent } from '@shared/components/dialog.component';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { Router } from '@angular/router';
import { MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, FormGroup } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
export interface CustomCssDialogData {
    cssValue: string;
    required?: boolean;
    title?: string;
    saveLabel?: string;
    cancelLabel?: string;
}
export declare class CustomCssDialogComponent extends DialogComponent<CustomCssDialogComponent, object> {
    protected store: Store<AppState>;
    protected router: Router;
    data: CustomCssDialogData;
    dialogRef: MatDialogRef<CustomCssDialogComponent, object>;
    fb: FormBuilder;
    private translate;
    cssFormGroup: FormGroup;
    title: any;
    saveButtonLabel: any;
    cancelButtonLabel: any;
    required: boolean;
    constructor(store: Store<AppState>, router: Router, data: CustomCssDialogData, dialogRef: MatDialogRef<CustomCssDialogComponent, object>, fb: FormBuilder, translate: TranslateService);
    cancel(): void;
    add(): void;
}
