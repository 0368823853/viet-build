import { OnInit } from '@angular/core';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { DialogComponent } from '@shared/components/dialog.component';
import { Router } from '@angular/router';
export declare class AddQuickLinkDialogComponent extends DialogComponent<AddQuickLinkDialogComponent, string> implements OnInit {
    protected store: Store<AppState>;
    protected router: Router;
    private errorStateMatcher;
    dialogRef: MatDialogRef<AddQuickLinkDialogComponent, string>;
    fb: UntypedFormBuilder;
    addQuickLinkFormGroup: UntypedFormGroup;
    constructor(store: Store<AppState>, router: Router, errorStateMatcher: ErrorStateMatcher, dialogRef: MatDialogRef<AddQuickLinkDialogComponent, string>, fb: UntypedFormBuilder);
    ngOnInit(): void;
    cancel(): void;
    add(link: string): void;
}
