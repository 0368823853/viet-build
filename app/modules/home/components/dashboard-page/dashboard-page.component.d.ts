import { AfterViewInit, ChangeDetectorRef, ElementRef, EventEmitter, Injector, NgZone, OnDestroy, OnInit, Renderer2, SimpleChanges, ViewContainerRef } from '@angular/core';
import { PageComponent } from '@shared/components/page.component';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { ActivatedRoute, Router } from '@angular/router';
import { UtilsService } from '@core/services/utils.service';
import { Dashboard, DashboardConfiguration, LayoutType, WidgetLayout } from '@app/shared/models/dashboard.models';
import { DashboardContext, DashboardPageLayoutContext, DashboardPageLayouts, DashboardPageScope, IDashboardController } from './dashboard-page.models';
import { BreakpointObserver } from '@angular/cdk/layout';
import { AuthUser } from '@shared/models/user.model';
import { Widget, WidgetInfo, WidgetPosition, widgetType } from '@shared/models/widget.models';
import { DialogService } from '@core/services/dialog.service';
import { EntityService } from '@core/http/entity.service';
import { DashboardUtilsService } from '@core/services/dashboard-utils.service';
import { DashboardService } from '@core/http/dashboard.service';
import { DashboardContextMenuItem, IDashboardComponent, WidgetContextMenuItem } from '../../models/dashboard-component.models';
import { WidgetComponentService } from '../../components/widget/widget-component.service';
import { ItemBufferService } from '@core/services/item-buffer.service';
import { MatDialog } from '@angular/material/dialog';
import { EditWidgetComponent } from '@home/components/dashboard-page/edit-widget.component';
import { TranslateService } from '@ngx-translate/core';
import { ImportExportService } from '@shared/import-export/import-export.service';
import { AuthState } from '@app/core/auth/auth.models';
import { Overlay } from '@angular/cdk/overlay';
import { DashboardWidgetSelectComponent } from '@home/components/dashboard-page/dashboard-widget-select.component';
import { MobileService } from '@core/services/mobile.service';
import { IAliasController } from '@core/api/widget-api.models';
import { MatButton } from '@angular/material/button';
import { TbPopoverService } from '@shared/components/popover.service';
import { TbPopoverComponent } from '@shared/components/popover.component';
import { HasDirtyFlag } from '@core/guards/confirm-on-exit.guard';
import { MenuSection } from "@core/services/menu.models";
import { WhiteLabelingService } from "@core/http/white-labeling.service";
export declare class DashboardPageComponent extends PageComponent implements IDashboardController, HasDirtyFlag, OnInit, AfterViewInit, OnDestroy {
    protected store: Store<AppState>;
    protected window: Window;
    protected document: Document;
    protected breakpointObserver: BreakpointObserver;
    protected route: ActivatedRoute;
    protected router: Router;
    protected utils: UtilsService;
    protected dashboardUtils: DashboardUtilsService;
    protected entityService: EntityService;
    protected dialogService: DialogService;
    protected widgetComponentService: WidgetComponentService;
    protected dashboardService: DashboardService;
    protected itembuffer: ItemBufferService;
    protected importExport: ImportExportService;
    protected mobileService: MobileService;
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
    LayoutType: typeof LayoutType;
    private destroyed;
    private forcePristine;
    get isDirty(): boolean;
    set isDirty(value: boolean);
    authState: AuthState;
    authUser: AuthUser;
    dashboardPageClass: string;
    embedded: boolean;
    currentState: string;
    private hideToolbarValue;
    set hideToolbar(hideToolbar: boolean);
    get hideToolbar(): boolean;
    syncStateWithQueryParam: boolean;
    dashboard: Dashboard;
    dashboardConfiguration: DashboardConfiguration;
    parentDashboard?: IDashboardComponent;
    popoverComponent?: TbPopoverComponent;
    parentAliasController?: IAliasController;
    dashboardContainer: ElementRef<HTMLElement>;
    dashboardContent: ElementRef<HTMLElement>;
    prevDashboard: Dashboard;
    iframeMode: boolean;
    widgetEditMode: boolean;
    singlePageMode: boolean;
    forceFullscreen: boolean;
    readonly: boolean;
    isMobileApp: boolean;
    isFullscreen: boolean;
    isEdit: boolean;
    isEditingWidget: boolean;
    isEditingWidgetClosed: boolean;
    isMobile: boolean;
    forceDashboardMobileMode: boolean;
    isAddingWidget: boolean;
    isAddingWidgetClosed: boolean;
    filterWidgetTypes: widgetType[];
    isToolbarOpened: boolean;
    isToolbarOpenedAnimate: boolean;
    isRightLayoutOpened: boolean;
    editingWidget: Widget;
    editingWidgetLayout: WidgetLayout;
    editingWidgetOriginal: Widget;
    editingWidgetLayoutOriginal: WidgetLayout;
    editingWidgetSubtitle: string;
    editingLayoutCtx: DashboardPageLayoutContext;
    thingsboardVersion: string;
    translatedDashboardTitle: string;
    currentDashboardId: string;
    currentCustomerId: string;
    currentDashboardScope: DashboardPageScope;
    setStateDashboardId: boolean;
    addingLayoutCtx: DashboardPageLayoutContext;
    mainLayoutSize: {
        width: string;
        height: string;
        maxWidth: string;
        minWidth: string;
    };
    rightLayoutSize: {
        width: string;
        height: string;
    };
    private dashboardLogoCache;
    private defaultDashboardLogo;
    private dashboardResize$;
    dashboardCtx: DashboardContext;
    layouts: DashboardPageLayouts;
    updateBreadcrumbs: EventEmitter<any>;
    private rxSubscriptions;
    showNameVersion: boolean;
    platformName: string;
    platformVersion: string;
    get toolbarOpened(): boolean;
    set toolbarOpened(toolbarOpened: boolean);
    get rightLayoutOpened(): boolean;
    set rightLayoutOpened(rightLayoutOpened: boolean);
    get mobileDisplayRightLayoutFirst(): boolean;
    set mobileDisplayRightLayoutFirst(mobileDisplayRightLayoutFirst: boolean);
    editWidgetComponent: EditWidgetComponent;
    dashboardWidgetSelectComponent: DashboardWidgetSelectComponent;
    private changeMobileSize;
    constructor(store: Store<AppState>, window: Window, document: Document, breakpointObserver: BreakpointObserver, route: ActivatedRoute, router: Router, utils: UtilsService, dashboardUtils: DashboardUtilsService, entityService: EntityService, dialogService: DialogService, widgetComponentService: WidgetComponentService, dashboardService: DashboardService, itembuffer: ItemBufferService, importExport: ImportExportService, mobileService: MobileService, dialog: MatDialog, translate: TranslateService, popoverService: TbPopoverService, renderer: Renderer2, ngZone: NgZone, embeddedValue: any, overlay: Overlay, viewContainerRef: ViewContainerRef, cd: ChangeDetectorRef, elRef: ElementRef, injector: Injector, //Bkav HoanNTh: IOTT-2339: private -> protected
    whiteLabelService: WhiteLabelingService);
    ngOnInit(): void;
    ngAfterViewInit(): void;
    private init;
    private updateDashboardCss;
    private cleanupDashboardCss;
    private reset;
    ngOnDestroy(): void;
    runChangeDetection(): void;
    openToolbar(): void;
    closeToolbar(): void;
    showCloseToolbar(): boolean;
    hideFullscreenButton(): boolean;
    toolbarAlwaysOpen(): boolean;
    private hideToolbarSetting;
    displayTitle(): boolean;
    private getTranslatedDashboardTitle;
    displayExport(): boolean;
    displayUpdateDashboardImage(): boolean;
    displayDashboardTimewindow(): boolean;
    displayDashboardsSelect(): boolean;
    displayEntitiesSelect(): boolean;
    displayFilters(): boolean;
    showDashboardLogo(): boolean;
    get dashboardLogo(): string;
    showRightLayoutSwitch(): boolean;
    toggleLayouts(): void;
    openRightLayout(): void;
    updateLayoutSizes(): void;
    private updateMainLayoutSize;
    private updateRightLayoutSize;
    private calculateWidth;
    isPublicUser(): boolean;
    isTenantAdmin(): boolean;
    isSystemAdmin(): boolean;
    exportDashboard($event: Event): void;
    openEntityAliases($event: Event): void;
    openFilters($event: Event): void;
    openDashboardSettings($event: Event): void;
    manageDashboardStates($event: Event): void;
    manageDashboardLayouts($event: Event): void;
    private moveWidgets;
    private updateDashboardLayouts;
    private updateStates;
    importWidget($event: Event): void;
    private editMissingAliases;
    currentDashboardIdChanged(dashboardId: string): void;
    toggleDashboardEditMode(): void;
    saveDashboard(): void;
    openDashboardState(state: string, openRightLayout?: boolean): void;
    private updateLayouts;
    private updateLayout;
    private setEditMode;
    private resetHighlight;
    private entityAliasesUpdated;
    private filtersUpdated;
    private notifyDashboardToggleEditMode;
    private notifyDashboardUpdated;
    helpLinkIdForWidgetType(): string;
    addWidget($event: Event, layoutCtx?: DashboardPageLayoutContext): void;
    onAddWidgetClosed(): void;
    detailsDrawerOpenedStart(): void;
    detailsDrawerClosed(): void;
    private addWidgetToLayout;
    private isAddingToScadaLayout;
    private selectTargetLayout;
    private addWidgetToDashboard;
    addWidgetFromType(widget: WidgetInfo): void;
    onRevertWidgetEdit(): void;
    saveWidget(): void;
    onEditWidgetClosed(): void;
    editWidget($event: Event, layoutCtx: DashboardPageLayoutContext, widget: Widget): void;
    showLayoutConfigInEdit(layoutCtx: DashboardPageLayoutContext): boolean;
    replaceReferenceWithWidgetCopy($event: Event, layoutCtx: DashboardPageLayoutContext, widget: Widget): void;
    copyWidget($event: Event, layoutCtx: DashboardPageLayoutContext, widget: Widget): void;
    copyWidgetReference($event: Event, layoutCtx: DashboardPageLayoutContext, widget: Widget): void;
    pasteWidget($event: Event, layoutCtx: DashboardPageLayoutContext, pos: WidgetPosition): void;
    pasteWidgetReference($event: Event, layoutCtx: DashboardPageLayoutContext, pos: WidgetPosition): void;
    removeWidget($event: Event, layoutCtx: DashboardPageLayoutContext, widget: Widget): void;
    exportWidget($event: Event, layoutCtx: DashboardPageLayoutContext, widget: Widget, widgetTitle: string): void;
    dashboardMouseDown($event: Event, layoutCtx: DashboardPageLayoutContext): void;
    widgetClicked($event: Event, layoutCtx: DashboardPageLayoutContext, widget: Widget): void;
    widgetMouseDown($event: Event, layoutCtx: DashboardPageLayoutContext, widget: Widget): void;
    prepareDashboardContextMenu(layoutCtx: DashboardPageLayoutContext): Array<DashboardContextMenuItem>;
    prepareWidgetContextMenu(layoutCtx: DashboardPageLayoutContext, widget: Widget, isReference: boolean): Array<WidgetContextMenuItem>;
    clearSelectedWidgetBundle(): void;
    editWidgetsTypesToDisplay($event: Event): void;
    updateDashboardImage($event: Event): void;
    toggleVersionControl($event: Event, versionControlButton: MatButton): void;
    get showMainLayoutFiller(): boolean;
    get currentBreakpointValue(): string;
    private parseBreakpointsResponse;
    private isMobileSize;
    /**
     * ------------------------------------------ Bkav --------------------------------------------------------------
     */
    /**
     * Bkav HienDTk: IOTT-1810
     * @protected
     */
    protected breakpointObserverSidenav(): void;
    /**
     * Bkav HienDTk: IOTT-1810
     */
    /**
     * Bkav HuyenDTTk: #IOTT-1817
     * Gán giá trị từ mảng menu ở DashboardSetting
     */
    protected initMenuSections(): void;
    /**
     * Bkav HuyenDTTk: IOTT-1852
     * Cập nhật parentDashboard, để BkavDashboardPageComponent lấy được dashboardWidgets => Lấy widgetContext để ẩn/hiện MenuSection
     */
    ngOnChanges(changes: SimpleChanges): void;
    /**
     * Bkav HuyenDTTk: IOTT-1852
     * Hủy lắng nghe parentDashboard
     */
    protected unsubscribeParentDashboard(): void;
    protected updateMenuSections(menuSections: Array<MenuSection>): void;
    /**
     * Bkav HuyenDTTk: #IOTT-1855: #IOTT-1854:
     *   -Khởi tạo Menu với state active
     */
    /**
     * Bkav HuyenDTTk:
     * Xử lý thêm điều kiện cho mỗi MenuSection:
     *    -#IOTT-1817: Đăng ký hàm xử lý callback cho mỗi MenuSection     //Cách khác: dùng @Output truyền menuSection lần lượt từ: BkavCustomMenuLinkComponent -> BkavDashboardSideMenuComponent -> BkavDashboardPageComponent <code nhiều hơn>
     *    -#IOTT-1852: Ẩn/hiện MenuSection theo cấu hình DashboardSetting
     *    -#IOTT-1854: Thêm tham số menuSections truyền vào, kiểm soát đầu vào buildMenu().
     */
    /**
     * Bkav HienDTk: update active menu IOTT-1855
     * @param dashboardStateId
     * @private
     */
    /**
     * Bkav HuyenDTTk: #IOTT-1817, #IOTT-1853
     * Xử lý click MenuSection thì hiện Dashboard State tương ứng:
     */
    updateDashboardState: (section: MenuSection) => void;
    /**
     * Bkav HuyenDTTk: #IOTT-1817
     * Lấy ra mảng MenuSection từ DashboardSetting đã qua các điều kiện lọc
     */
    /**
     * Bkav HienDTk: check setting notification - IOTT-1924
     * Bkav HuyenDTTk: IOTT-2394: BKAV_FE_3: Bật/tắt icon notification ở Dashboard
     */
    displayNotification(): boolean;
}
