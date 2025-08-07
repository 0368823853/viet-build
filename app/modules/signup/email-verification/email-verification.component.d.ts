/**
 * Create by VietNTb
 * Bkav VietNTb: BKAV_FE_22 IOTT-3069: [Sign Up] Code giao diện
 */
import { OnInit } from '@angular/core';
import { ActivatedRoute } from "@angular/router";
import { AuthService } from "@core/auth/auth.service";
export declare class EmailVerificationComponent implements OnInit {
    private route;
    private auth;
    email: string | null;
    constructor(route: ActivatedRoute, auth: AuthService);
    ngOnInit(): void;
    onResendEmail(): void;
}
