/**
 * Create by VietNTb
 * Bkav VietNTb: BKAV_FE_22 IOTT-3069: [Sign Up] Code giao diện
 */
import { OnInit } from '@angular/core';
import { DialogComponent } from "@shared/components/dialog.component";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { Router } from "@angular/router";
import { MatDialogRef } from "@angular/material/dialog";
import { EntityTypeTranslation } from "@shared/models/entity-type.models";
import { UntypedFormGroup } from "@angular/forms";
export declare class AcceptComponent extends DialogComponent<AcceptComponent> implements OnInit {
    protected store: Store<AppState>;
    protected router: Router;
    dialogRef: MatDialogRef<AcceptComponent>;
    data: {
        title: string;
        content: string;
    };
    translations: EntityTypeTranslation;
    detailsForm: UntypedFormGroup;
    constructor(store: Store<AppState>, router: Router, dialogRef: MatDialogRef<AcceptComponent>, data: {
        title: string;
        content: string;
    });
    ngOnInit(): void;
    cancel(): void;
    onAccept(): void;
}
