/**
 * Create by VietNTb
 * Bkav VietNTb: BKAV_FE_22 IOTT-3069: [Sign Up] Code giao diện
 */
import { OnInit } from '@angular/core';
import { PageComponent } from "@shared/components/page.component";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { FormBuilder, FormGroup } from "@angular/forms";
import { Router } from "@angular/router";
import { SignUpService } from "@core/http/sign-up.service";
import { TranslateService } from "@ngx-translate/core";
import { MatDialog } from "@angular/material/dialog";
export declare class SignupComponent extends PageComponent implements OnInit {
    protected store: Store<AppState>;
    private signUpService;
    fb: FormBuilder;
    private translate;
    private dialog;
    private router;
    signUpForm: FormGroup;
    agreedToTerms: boolean;
    agreedPrivacy: boolean;
    constructor(store: Store<AppState>, signUpService: SignUpService, fb: FormBuilder, translate: TranslateService, dialog: MatDialog, router: Router);
    ngOnInit(): void;
    private showError;
    signup(): void;
    openPrivacyPolicy(): void;
    openTermsOfUse(): void;
}
