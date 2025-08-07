import { OnInit } from '@angular/core';
import { AuthService } from '@core/auth/auth.service';
import { WhiteLabelingService } from "@core/http/white-labeling.service";
import { TitleService } from "@core/services/title.service";
import { LogoService } from "@core/services/logo.service";
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { PageComponent } from '@shared/components/page.component';
import { UntypedFormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { OAuth2ClientLoginInfo } from '@shared/models/oauth2.models';
export declare class LoginComponent extends PageComponent implements OnInit {
    protected store: Store<AppState>;
    private authService;
    private whiteLabelingService;
    private titleService;
    private logoService;
    fb: UntypedFormBuilder;
    private router;
    passwordViolation: boolean;
    loginFormGroup: import("@angular/forms").UntypedFormGroup;
    oauth2Clients: Array<OAuth2ClientLoginInfo>;
    constructor(store: Store<AppState>, authService: AuthService, whiteLabelingService: WhiteLabelingService, // Bkav NhatNT: BKAV_FE_20: IOTT-3163: thêm
    titleService: TitleService, // Bkav NhatNT: BKAV_FE_20: IOTT-3163: thêm
    logoService: LogoService, // Bkav NhatNT: BKAV_FE_20: IOTT-3163: thêm
    fb: UntypedFormBuilder, router: Router);
    ngOnInit(): void;
    login(): void;
    getOAuth2Uri(oauth2Client: OAuth2ClientLoginInfo): string;
    private applyLoginWhiteLabel;
    private scopeCustomCss;
}
