import { ElementRef, OnInit, ViewContainerRef } from '@angular/core';
import { PageComponent } from "@shared/components/page.component";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { WidgetContext } from "@home/models/widget-component.models";
import { Overlay } from '@angular/cdk/overlay';
import { AuthService } from "@core/auth/auth.service";
import { Authority } from "@shared/models/authority.enum";
import { UtilsService } from "@core/services/utils.service";
import { isUndefinedOrNull } from "@core/utils";
interface ToolbarWidgetSettings {
    systemName: string;
}
export declare class ToolbarWidgetComponent extends PageComponent implements OnInit {
    protected store: Store<AppState>;
    private overlay;
    private nativeElement;
    viewContainerRef: ViewContainerRef;
    private authService;
    private utils;
    ctx: WidgetContext;
    settings: ToolbarWidgetSettings;
    name: string;
    permissionAdmin: string;
    permissionManagePPC: string;
    permissionUser: string;
    permisions: string[];
    defaultPermission: string;
    protected readonly isUndefinedOrNull: typeof isUndefinedOrNull;
    authority$: import("rxjs").Observable<Authority>;
    constructor(store: Store<AppState>, overlay: Overlay, nativeElement: ElementRef, viewContainerRef: ViewContainerRef, authService: AuthService, utils: UtilsService);
    ngOnInit(): void;
    /**
     * Bkav HuyenDTTk: #IOTT-703: [Toolbar Widget-icon Apps]: Xử lý ẩn/hiện overlay khi click icon Apps
     * @param $event
     */
    showDashboards($event: MouseEvent): void;
    /**
     * Bkav HienDTk: them ham logout
     */
    logout(): void;
    switchPermistion(permission: any): void;
    checkUserPermission(permission: string): boolean;
    /**
     * Bkav HienDTk: them ham translate - IOTT-1530
     * @param permission
     */
    getTextswitchPermistion(permission: string): string;
}
export {};
