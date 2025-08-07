/**
 * Create by VietNTb
 * Bkav VietNTb: BKAV_FE_22 IOTT-3069: [Sign Up] Code giao diện
 */
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SignUpRequest } from "@shared/models/signup-request.model";
export declare class SignUpService {
    private http;
    constructor(http: HttpClient);
    signUp(request: SignUpRequest): Observable<string>;
    getPrivacyPolicy(): Observable<string>;
    getTermsOfUse(): Observable<string>;
}
