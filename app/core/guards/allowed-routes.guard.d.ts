import { NgZone } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, CanActivateChild, Router, RouterStateSnapshot } from '@angular/router';
import { Store } from '@ngrx/store';
import { AppState } from '../core.state';
import { AuthState } from '../auth/auth.models';
import { Observable } from 'rxjs';
import { MenuService } from '../public-api';
/**
 * Created by Bkav TienPVd on 16/6/2025
 * BKAV_FE_19, IOTT-3148 : [Custom Menu] Sửa một số lỗi liên quan đến phân quyền router
 */
export declare class AllowedRoutesGuard implements CanActivate, CanActivateChild {
    private store;
    private router;
    private zone;
    private menuService;
    constructor(store: Store<AppState>, router: Router, zone: NgZone, menuService: MenuService);
    getAuthState(): Observable<AuthState>;
    canActivate(next: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | import("@angular/router").UrlTree>;
    canActivateChild(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | import("@angular/router").UrlTree>;
}
