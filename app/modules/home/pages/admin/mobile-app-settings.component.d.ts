import { OnDestroy } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { PageComponent } from '@shared/components/page.component';
import { FormBuilder, FormGroup } from '@angular/forms';
import { HasConfirmForm } from '@core/guards/confirm-on-exit.guard';
import { MobileApplicationService } from '@core/http/mobile-application.service';
import { BadgePosition, MobileAppSettings } from '@shared/models/mobile-app.models';
export declare class MobileAppSettingsComponent extends PageComponent implements HasConfirmForm, OnDestroy {
    protected store: Store<AppState>;
    private mobileAppService;
    private fb;
    mobileAppSettingsForm: FormGroup;
    mobileAppSettings: MobileAppSettings;
    private readonly destroy$;
    badgePositionTranslationsMap: Map<BadgePosition, string>;
    constructor(store: Store<AppState>, mobileAppService: MobileApplicationService, fb: FormBuilder);
    ngOnDestroy(): void;
    private buildMobileAppSettingsForm;
    private processMobileAppSettings;
    private androidEnableChanged;
    private iosEnableChanged;
    save(): void;
    confirmForm(): FormGroup;
}
