import { AfterViewInit, ComponentFactoryResolver, Injector } from '@angular/core';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { UntypedFormControl, FormGroupDirective, NgForm } from '@angular/forms';
import { DialogComponent } from '@shared/components/dialog.component';
import { Router } from '@angular/router';
import { AssetProfile } from '@shared/models/asset.models';
import { AssetProfileComponent } from '@home/components/profile/asset-profile.component';
import { AssetProfileService } from '@core/http/asset-profile.service';
export interface AssetProfileDialogData {
    assetProfile: AssetProfile;
    isAdd: boolean;
}
export declare class AssetProfileDialogComponent extends DialogComponent<AssetProfileDialogComponent, AssetProfile> implements ErrorStateMatcher, AfterViewInit {
    protected store: Store<AppState>;
    protected router: Router;
    data: AssetProfileDialogData;
    dialogRef: MatDialogRef<AssetProfileDialogComponent, AssetProfile>;
    private componentFactoryResolver;
    private injector;
    private errorStateMatcher;
    private assetProfileService;
    isAdd: boolean;
    assetProfile: AssetProfile;
    submitted: boolean;
    assetProfileComponent: AssetProfileComponent;
    constructor(store: Store<AppState>, router: Router, data: AssetProfileDialogData, dialogRef: MatDialogRef<AssetProfileDialogComponent, AssetProfile>, componentFactoryResolver: ComponentFactoryResolver, injector: Injector, errorStateMatcher: ErrorStateMatcher, assetProfileService: AssetProfileService);
    ngAfterViewInit(): void;
    isErrorState(control: UntypedFormControl | null, form: FormGroupDirective | NgForm | null): boolean;
    cancel(): void;
    save(): void;
}
