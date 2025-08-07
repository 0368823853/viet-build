import { BaseData } from "@shared/models/base-data";
import { CustomMenuId } from "@shared/models/id/custom-menu-id";
import { DashboardId } from "@shared/models/id/dashboard-id";
import { MenuId } from '@app/core/public-api';
import { FormGroup } from "@angular/forms";
/**
 * Create by ThieuNN on 12/05/2025
 * BKAV_FE_19, IOTT-2915: Làm giao diện
 */
export interface CustomMenu extends BaseData<CustomMenuId> {
    name?: string;
    assigneeType: string;
    scope: string;
    assignTo?: string[];
}
export declare enum CustomMenuType {
    NO_ASSIGN = "NO_ASSIGN",
    ALL = "ALL",
    USERS = "USERS",
    CUSTOMERS = "CUSTOMERS",
    TENANT = "TENANT",
    CUSTOMER = "CUSTOMER",
    USER = "USER",
    SYS_ADMIN = "SYS_ADMIN"
}
export interface MenuItem {
    id?: string;
    name: string;
    nameToSave?: string;
    icon: string;
    formIcon?: FormGroup;
    visible?: boolean;
    children?: MenuItem[];
    type: CustomMenuItemType;
    linkType?: CustomMenuItemLinkType;
    dashboardId?: DashboardId;
    hideDashboardToolbar?: boolean;
    url?: string;
    setAccessToken?: boolean;
    isAdd?: boolean;
    menuItemType?: MenuItemType;
    hideItemType?: boolean;
    homeType?: HomeType;
    index?: number;
    originalIcon?: string;
    isChange?: boolean;
}
export interface CustomMenuConfig {
    items: Array<HomeMenuItem | DefaultMenuItem | CustomMenuItem>;
}
export interface HomeMenuItem extends DefaultMenuItem {
    homeType: HomeType;
    dashboardId: DashboardId;
    hideDashboardToolbar: boolean;
}
export interface DefaultMenuItem {
    type: CustomMenuItemType;
    id: MenuId;
    name: string;
    icon: string;
    visible: boolean;
    pages?: Array<HomeMenuItem | DefaultMenuItem | CustomMenuItem>;
}
export interface CustomMenuItem {
    type: CustomMenuItemType;
    name: string;
    icon: string;
    menuItemType: MenuItemType;
    linkType: CustomMenuItemLinkType;
    dashboardId: DashboardId;
    hideDashboardToolbar: boolean;
    url: string;
    setAccessToken: boolean;
    visible: boolean;
    pages?: Array<HomeMenuItem | DefaultMenuItem | CustomMenuItem>;
}
export declare enum CustomMenuItemType {
    HOME = "HOME",
    DEFAULT = "DEFAULT",
    CUSTOM = "CUSTOM"
}
export declare enum MenuItemType {
    LINK = "LINK",
    SECTION = "SECTION"
}
export declare enum CustomMenuItemLinkType {
    URL = "URL",
    DASHBOARD = "DASHBOARD"
}
export declare enum HomeType {
    DEFAULT = "DEFAULT",
    DASHBOARD = "DASHBOARD"
}
