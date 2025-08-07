import { OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { UntypedFormBuilder } from '@angular/forms';
import { DashboardService } from '@core/http/dashboard.service';
import { DashboardInfo } from '@app/shared/models/dashboard.models';
import { TranslateService } from '@ngx-translate/core';
import { DialogComponent } from '@shared/components/dialog.component';
import { Router } from '@angular/router';
export interface MakeDashboardPublicDialogData {
    dashboard: DashboardInfo;
}
export declare class MakeDashboardPublicDialogComponent extends DialogComponent<MakeDashboardPublicDialogComponent> implements OnInit {
    protected store: Store<AppState>;
    protected router: Router;
    data: MakeDashboardPublicDialogData;
    translate: TranslateService;
    private dashboardService;
    dialogRef: MatDialogRef<MakeDashboardPublicDialogComponent>;
    fb: UntypedFormBuilder;
    dashboard: DashboardInfo;
    publicLink: string;
    constructor(store: Store<AppState>, router: Router, data: MakeDashboardPublicDialogData, translate: TranslateService, dashboardService: DashboardService, dialogRef: MatDialogRef<MakeDashboardPublicDialogComponent>, fb: UntypedFormBuilder);
    ngOnInit(): void;
    close(): void;
    onPublicLinkCopied($event: any): void;
}
