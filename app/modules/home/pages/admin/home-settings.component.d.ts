import { OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { PageComponent } from '@shared/components/page.component';
import { Router } from '@angular/router';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { HasConfirmForm } from '@core/guards/confirm-on-exit.guard';
import { DashboardService } from '@core/http/dashboard.service';
export declare class HomeSettingsComponent extends PageComponent implements OnInit, HasConfirmForm {
    protected store: Store<AppState>;
    private router;
    private dashboardService;
    fb: UntypedFormBuilder;
    homeSettings: UntypedFormGroup;
    constructor(store: Store<AppState>, router: Router, dashboardService: DashboardService, fb: UntypedFormBuilder);
    ngOnInit(): void;
    save(): void;
    confirmForm(): UntypedFormGroup;
    private setHomeDashboardInfo;
}
