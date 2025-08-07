import { AfterViewInit, OnDestroy } from '@angular/core';
import { DialogComponent } from '@shared/components/dialog.component';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { Router } from '@angular/router';
import { MatDialogRef } from '@angular/material/dialog';
import { FormGroupDirective, NgForm, UntypedFormControl } from '@angular/forms';
import { DomainInfo } from '@shared/models/oauth2.models';
import { ErrorStateMatcher } from '@angular/material/core';
import { DomainService } from "@core/http/domain.service";
import { DomainComponent } from "@home/pages/admin/oauth2/domains/domain.component";
export declare class DomainDialogComponent extends DialogComponent<DomainDialogComponent, DomainInfo> implements OnDestroy, AfterViewInit {
    protected store: Store<AppState>;
    protected router: Router;
    protected dialogRef: MatDialogRef<DomainDialogComponent, DomainInfo>;
    private domainService;
    private errorStateMatcher;
    submitted: boolean;
    domainComponent: DomainComponent;
    constructor(store: Store<AppState>, router: Router, dialogRef: MatDialogRef<DomainDialogComponent, DomainInfo>, domainService: DomainService, errorStateMatcher: ErrorStateMatcher);
    ngAfterViewInit(): void;
    isErrorState(control: UntypedFormControl | null, form: FormGroupDirective | NgForm | null): boolean;
    cancel(): void;
    save(): void;
    helpLinkId(): string;
}
