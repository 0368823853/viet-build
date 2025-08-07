import { OnInit } from '@angular/core';
import { CustomMenuItemType, CustomMenuType, MenuItem, MenuItemType } from "@shared/models/custom-menu.model";
import { MatDialog } from "@angular/material/dialog";
import { CdkDragDrop } from "@angular/cdk/drag-drop";
import { MenuService } from "@core/services/menu.service";
import { ActivatedRoute, Router } from "@angular/router";
import { CustomMenuService } from "@core/http/custom-menu.service";
import { TranslateService } from "@ngx-translate/core";
import { FormBuilder } from "@angular/forms";
import { HasDirtyFlag } from "@core/guards/confirm-on-exit.guard";
import { MenuGenerationType } from "@home/pages/white-labeling/custom-menu/menu-item-content-tab.component";
/**
 * Create by ThieuNN on 03/06/2025
 * BKAV_FE_19, IOTT-3066: Làm giao diện
 */
export declare class IsChange {
    isChange: boolean;
    constructor(isChange: boolean);
}
export declare class MenuConfigComponent implements OnInit, HasDirtyFlag {
    private route;
    private dialog;
    private menuService;
    private router;
    private customMenuService;
    protected translate: TranslateService;
    private fb;
    showHiddenItems: boolean;
    headerTitle: string;
    menuId: string;
    menuScope: CustomMenuType;
    menuItems: MenuItem[];
    backNavigationCommands?: any[];
    menuItemsDefault: MenuItem[];
    menuItemBeforeEdit: MenuItem[];
    isChange: IsChange;
    constructor(route: ActivatedRoute, dialog: MatDialog, menuService: MenuService, router: Router, customMenuService: CustomMenuService, translate: TranslateService, fb: FormBuilder);
    ngOnInit(): void;
    get isDirty(): boolean;
    set isDirty(value: boolean);
    loadMenuItems(menuId: string): void;
    private mapToMenuItem;
    private mapMenuSectionToItem;
    setMenuItemsDefault(): void;
    toggleShowHidden(): void;
    hideAllMenuItems(): void;
    private hideItems;
    resetToDefault(): void;
    addCustomMenuItem(): void;
    cancel(): void;
    save(): void;
    dropMainItem(event: CdkDragDrop<MenuItem[]>): void;
    dropChildItem(event: CdkDragDrop<MenuItem[]>, parentItem: MenuItem): void;
    getChildListId(index: number): string;
    goBack(): void;
    deepCloneMenuItems(items: MenuItem[]): MenuItem[];
    addSubitem(parrentIndex: number): void;
    normalizeMenuItem(item: MenuItem): any;
    markChangedMenuItems(current: MenuItem, original: MenuItem): boolean;
    markChangedMenus(currentMenus: MenuItem[], originalMenus: MenuItem[]): void;
    protected readonly CustomMenuItemType: typeof CustomMenuItemType;
    protected readonly MenuItemType: typeof MenuItemType;
    protected readonly menuGenerationType: typeof MenuGenerationType;
}
