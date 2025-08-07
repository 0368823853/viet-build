import { OnInit } from '@angular/core';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, FormGroupDirective, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { DialogComponent } from '@app/shared/components/dialog.component';
import { ComplexFilterPredicateInfo, ComplexOperation } from '@shared/models/query/query.models';
import { ComplexFilterPredicateDialogData } from '@home/components/filter/filter-component.models';
export declare class ComplexFilterPredicateDialogComponent extends DialogComponent<ComplexFilterPredicateDialogComponent, ComplexFilterPredicateInfo> implements OnInit, ErrorStateMatcher {
    protected store: Store<AppState>;
    protected router: Router;
    data: ComplexFilterPredicateDialogData;
    private errorStateMatcher;
    dialogRef: MatDialogRef<ComplexFilterPredicateDialogComponent, ComplexFilterPredicateInfo>;
    private fb;
    complexFilterFormGroup: UntypedFormGroup;
    complexOperations: string[];
    complexOperationEnum: typeof ComplexOperation;
    complexOperationTranslations: Map<ComplexOperation, string>;
    isAdd: boolean;
    submitted: boolean;
    constructor(store: Store<AppState>, router: Router, data: ComplexFilterPredicateDialogData, errorStateMatcher: ErrorStateMatcher, dialogRef: MatDialogRef<ComplexFilterPredicateDialogComponent, ComplexFilterPredicateInfo>, fb: UntypedFormBuilder);
    ngOnInit(): void;
    isErrorState(control: UntypedFormControl | null, form: FormGroupDirective | NgForm | null): boolean;
    cancel(): void;
    save(): void;
}
