import { CustomMenuItemType, MenuItem, MenuItemType } from "@shared/models/custom-menu.model";
import { IsChange } from "@home/pages/white-labeling/custom-menu/menu-config.component";
import { MatDialog } from "@angular/material/dialog";
import { TranslateService } from "@ngx-translate/core";
/**
 * Create by ThieuNN on 30/06/2025
 * BKAV_FE_19, IOTT-3249: [Custome menu] Tách item config thành component riêng
 */
export declare enum MenuGenerationType {
    PARENT = "PARENT",
    CHILD = "CHILD",
    SUB_CHILD = "SUB_CHILD"
}
export declare class MenuItemContentTabComponent {
    private dialog;
    protected translate: TranslateService;
    item: MenuItem;
    menuItems: MenuItem[];
    isChange: IsChange;
    menuItemsDefault: MenuItem[];
    i?: number;
    j?: number;
    k?: number;
    showHiddenItems?: boolean;
    gen: MenuGenerationType;
    constructor(dialog: MatDialog, translate: TranslateService);
    toggleItemVisibility(item: MenuItem): void;
    onInputBlur(event: FocusEvent): void;
    editItem(item: MenuItem, idx: number): void;
    deleteItem(item: MenuItem, index: number, parrentIndex?: number): void;
    getMenuItemsDefault(menuId: string): MenuItem | null;
    private findMenuItemById;
    protected readonly CustomMenuItemType: typeof CustomMenuItemType;
    protected readonly menuGenerationType: typeof MenuGenerationType;
    protected readonly MenuItemType: typeof MenuItemType;
}
