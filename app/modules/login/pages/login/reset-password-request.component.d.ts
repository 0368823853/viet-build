import { OnInit } from '@angular/core';
import { AuthService } from '@core/auth/auth.service';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { PageComponent } from '@shared/components/page.component';
import { UntypedFormBuilder } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
export declare class ResetPasswordRequestComponent extends PageComponent implements OnInit {
    protected store: Store<AppState>;
    private authService;
    private translate;
    fb: UntypedFormBuilder;
    clicked: boolean;
    requestPasswordRequest: import("@angular/forms").UntypedFormGroup;
    constructor(store: Store<AppState>, authService: AuthService, translate: TranslateService, fb: UntypedFormBuilder);
    ngOnInit(): void;
    disableInputs(): void;
    sendResetPasswordLink(): void;
}
