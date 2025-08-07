/**
 * Bkav HuyenDTTk: BKAV_FE_10, IOTT-2647, IOTT-2680: Thêm class, code giao diện signup/emailVerified
 * - Gọi BE để active user qua emailCode
 * - Hiện giao diện tương ứng khi xử lý:
 *    +BE đang xử lý: Hiện & chạy thanh tiến trình
 *    +BE xử lý xong:
 *       -active user thành công: Hiện thông báo & enable nút Login. Ấn Login thì về giao diện đăng nhập.
 *           +Hỗ trợ login thẳng vào tài khoản user vừa đăng ký như bản PE.
 *       -active user lỗi: Hiện thông báo & disable nút Login.
 */
import { OnDestroy, OnInit } from '@angular/core';
import { PageComponent } from "@shared/components/page.component";
import { Subscription } from "rxjs";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { ActivatedRoute } from "@angular/router";
import { AuthService } from "@core/auth/auth.service";
export declare class EmailVerifiedComponent extends PageComponent implements OnInit, OnDestroy {
    protected store: Store<AppState>;
    private route;
    private authService;
    emailCode: string;
    sub: Subscription;
    progress: number;
    isProcessing: boolean;
    isLoginButtonEnabled: boolean;
    title: string;
    message: string;
    private progressInterval;
    private loginResponse?;
    constructor(store: Store<AppState>, route: ActivatedRoute, authService: AuthService);
    ngOnInit(): void;
    ngOnDestroy(): void;
    private startProgress;
    private stopProgress;
    login(): void;
}
