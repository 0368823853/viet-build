import { ChangeDetectorRef, ElementRef, NgZone, Renderer2, ViewContainerRef, Injector } from '@angular/core';
import { DashboardPageComponent } from "@home/components/dashboard-page/dashboard-page.component";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { BreakpointObserver } from "@angular/cdk/layout";
import { ActivatedRoute, Router } from "@angular/router";
import { UtilsService } from "@core/services/utils.service";
import { DashboardUtilsService } from "@core/services/dashboard-utils.service";
import { AuthService } from "@core/auth/auth.service";
import { EntityService } from "@core/http/entity.service";
import { DialogService } from "@core/services/dialog.service";
import { WidgetComponentService } from "@home/components/widget/widget-component.service";
import { DashboardService } from "@core/http/dashboard.service";
import { ItemBufferService } from "@core/services/item-buffer.service";
import { MobileService } from "@core/services/mobile.service";
import { UntypedFormBuilder } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { TranslateService } from "@ngx-translate/core";
import { TbPopoverService } from "@shared/components/popover.service";
import { Overlay } from "@angular/cdk/overlay";
import { MatSidenav } from "@angular/material/sidenav";
import { Observable, Subject, Subscription } from 'rxjs';
import { MenuSection } from "@core/services/menu.models";
import { MatButton } from "@angular/material/button";
import { ImportExportService } from "@shared/import-export/import-export.service";
import { WhiteLabelingService } from "@core/http/white-labeling.service";
export declare class BkavDashboardPageComponent extends DashboardPageComponent {
    protected store: Store<AppState>;
    protected window: Window;
    protected document: Document;
    protected breakpointObserver: BreakpointObserver;
    protected route: ActivatedRoute;
    protected router: Router;
    protected utils: UtilsService;
    protected dashboardUtils: DashboardUtilsService;
    protected authService: AuthService;
    protected entityService: EntityService;
    protected dialogService: DialogService;
    protected widgetComponentService: WidgetComponentService;
    protected dashboardService: DashboardService;
    protected itembuffer: ItemBufferService;
    protected importExport: ImportExportService;
    protected mobileService: MobileService;
    protected fb: UntypedFormBuilder;
    protected dialog: MatDialog;
    protected translate: TranslateService;
    protected popoverService: TbPopoverService;
    protected renderer: Renderer2;
    protected ngZone: NgZone;
    protected embeddedValue: any;
    protected overlay: Overlay;
    protected viewContainerRef: ViewContainerRef;
    protected cd: ChangeDetectorRef;
    elRef: ElementRef;
    protected injector: Injector;
    protected whiteLabelService: WhiteLabelingService;
    /** Bkav HuyenDTTk: IOTT-2483: BKAV_FE_4: Thêm Menu vào Dashboard
     * +K sửa logic file này, chỉ clean comment
     * +Note các commit liên quan:
     *  - IOTT-1810: Xử lý phần responsive cho menu và toolbar ở dashboard
     *  - IOTT-1817: Xử lý click menu thì hiện Dashboard State tương ứng
     *  - IOTT-1852: Ẩn/hiện MenuSection theo cấu hình DashboardSetting
     *  - IOTT-1855: Xử lý Active MenuSection
     *  - IOTT-1854: Update danh sách Menu khi save EditMode Dashboard
     *  ...
     */
    sidenavMode: 'over' | 'push' | 'side';
    sidenavOpened: boolean;
    sidenav: MatSidenav;
    menuSections$: Subject<Array<MenuSection>>;
    subscription: Subscription;
    menuItem: Array<MenuSection>;
    openButton: MatButton;
    constructor(store: Store<AppState>, window: Window, document: Document, breakpointObserver: BreakpointObserver, route: ActivatedRoute, router: Router, utils: UtilsService, dashboardUtils: DashboardUtilsService, authService: AuthService, entityService: EntityService, dialogService: DialogService, widgetComponentService: WidgetComponentService, dashboardService: DashboardService, itembuffer: ItemBufferService, importExport: ImportExportService, mobileService: MobileService, fb: UntypedFormBuilder, dialog: MatDialog, translate: TranslateService, popoverService: TbPopoverService, renderer: Renderer2, ngZone: NgZone, embeddedValue: any, overlay: Overlay, viewContainerRef: ViewContainerRef, cd: ChangeDetectorRef, elRef: ElementRef, injector: Injector, //BKav HoanNTh: IOTT-2339: private -> protected
    whiteLabelService: WhiteLabelingService);
    /**
     * Bkav HienDTk: lang nghe su thay doi cua break point -IOTT-1810
     * @protected
     */
    protected breakpointObserverSidenav(): void;
    /**
     * Bkav HienDTk: IOTT-1810
     */
    sidenavClicked(): void;
    /**
     * Bkav HuyenDTTk: #IOTT-1817
     * Lấy ra mảng MenuSection từ DashboardSetting đã qua các điều kiện lọc
     */
    protected menuSections(): Observable<Array<MenuSection>>;
    /**
     * Bkav HuyenDTTk: #IOTT-1817, #IOTT-1853
     * Xử lý click MenuSection thì hiện Dashboard State tương ứng:
     */
    updateDashboardState: (section: MenuSection) => void;
    /**
     * Bkav HuyenDTTk: #IOTT-1817, #IOTT-1852:
     *   -subscribe parentDashboard: Để ẩn/hiện MenuSection theo cấu hình DashboardSetting
     *   -Khởi tạo giá trị cho menuSections$
     */
    protected initMenuSections(): void;
    /**
     * Bkav HuyenDTTk:
     * Xử lý thêm điều kiện cho mỗi MenuSection:
     *    -#IOTT-1817: Đăng ký hàm xử lý callback cho mỗi MenuSection     //Cách khác: dùng @Output truyền menuSection lần lượt từ: BkavCustomMenuLinkComponent -> BkavDashboardSideMenuComponent -> BkavDashboardPageComponent <code nhiều hơn>
     *    -#IOTT-1852: Ẩn/hiện MenuSection theo cấu hình DashboardSetting
     *    -#IOTT-1854: Thêm tham số menuSections truyền vào, kiểm soát đầu vào buildMenu().
     */
    buildMenu(menuSections: Array<MenuSection>): Array<MenuSection>;
    /**
     * Bkav HienDTk: update active menu IOTT-1855
     * @param dashboardStateId
     * @private
     */
    private updateActiveMenu;
    /**
     * Bkav HuyenDTTk: #IOTT-1854:
     *   -Update danh sách Menu khi save EditMode Dashboard
     */
    protected updateMenuSections(menuSections: Array<MenuSection>): void;
    /**
     * Bkav HuyenDTTk: #IOTT-1855: #IOTT-1854:
     *   -Khởi tạo Menu với state active
     */
    private initializeMenuWithActiveState;
    /**
     * Bkav HienDTk: bo focus khi click vao icon 3 gach
     */
    blurButton(): void;
}
