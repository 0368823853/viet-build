import { OnDestroy, OnInit } from '@angular/core';
import { User } from '@shared/models/user.model';
import { Authority } from '@shared/models/authority.enum';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { AuthService } from '@core/auth/auth.service';
import { Router } from '@angular/router';
import { AttributeService } from "@core/http/attribute.service";
import { isUndefinedOrNull } from "@core/utils";
import { UtilsService } from "@core/services/utils.service";
export declare class BkavUserMenuComponent implements OnInit, OnDestroy {
    private store;
    private router;
    private authService;
    private attributeService;
    private utils;
    permisions: string[];
    defaultPermission: string;
    displayUserInfo: boolean;
    authorities: typeof Authority;
    authority$: import("rxjs").Observable<Authority>;
    authorityName$: import("rxjs").Observable<string>;
    userDisplayName$: import("rxjs").Observable<string>;
    constructor(store: Store<AppState>, router: Router, authService: AuthService, attributeService: AttributeService, utils: UtilsService);
    ngOnInit(): void;
    ngOnDestroy(): void;
    getAuthorityName(user: User): string;
    getUserDisplayName(user: User): string;
    openProfile(): void;
    openSecurity(): void;
    logout(): void;
    protected readonly isUndefinedOrNull: typeof isUndefinedOrNull;
    switchPermistion(permission: any): void;
    checkUserPermission(permission: string): boolean;
    /**
     * Bkav HienDTk: them ham translate - IOTT-1530
     * @param permission
     */
    getTextswitchPermistion(permission: string): string;
}
