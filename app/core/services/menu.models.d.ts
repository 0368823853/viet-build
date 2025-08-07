import { AuthState } from '@core/auth/auth.models';
import { UserPermissionsService } from "@core/http/user-permissions.service";
import { CustomMenuType } from "@shared/models/custom-menu.model";
export declare type MenuSectionType = 'link' | 'toggle';
export interface MenuSection {
    id?: MenuId | string;
    name: string;
    fullName?: string;
    type: MenuSectionType;
    path: string;
    icon: string;
    pages?: Array<MenuSection>;
    opened?: boolean;
    rootOnly?: boolean;
    customTranslate?: boolean;
    dashboardStateTitle?: string;
    dashboardStateId?: string;
    menuCallback?: (data?: any) => void;
    useShowItemFunction?: boolean;
    showItemFunctionBody?: string;
    isActive?: boolean;
    hasCustomName?: boolean;
}
export interface MenuReference {
    id: MenuId;
    pages?: Array<MenuReference>;
}
export interface HomeSectionReference {
    name: string;
    places: Array<MenuId>;
}
export interface HomeSection {
    name: string;
    places: Array<MenuSection>;
}
export declare enum MenuId {
    home = "home",
    tenants = "tenants",
    tenant_profiles = "tenant_profiles",
    resources = "resources",
    widget_library = "widget_library",
    widget_types = "widget_types",
    widgets_bundles = "widgets_bundles",
    images = "images",
    scada_symbols = "scada_symbols",
    resources_library = "resources_library",
    notifications_center = "notifications_center",
    notification_inbox = "notification_inbox",
    notification_sent = "notification_sent",
    notification_recipients = "notification_recipients",
    notification_templates = "notification_templates",
    notification_rules = "notification_rules",
    settings = "settings",
    general = "general",
    mail_server = "mail_server",
    home_settings = "home_settings",
    notification_settings = "notification_settings",
    repository_settings = "repository_settings",
    auto_commit_settings = "auto_commit_settings",
    queues = "queues",
    mobile_app_settings = "mobile_app_settings",
    security_settings = "security_settings",
    security_settings_general = "security_settings_general",
    two_fa = "two_fa",
    oauth2 = "oauth2",
    domains = "domains",
    mobile_apps = "mobile_apps",
    clients = "clients",
    audit_log = "audit_log",
    alarms = "alarms",
    dashboards = "dashboards",
    entities = "entities",
    devices = "devices",
    assets = "assets",
    entity_views = "entity_views",
    profiles = "profiles",
    device_profiles = "device_profiles",
    asset_profiles = "asset_profiles",
    customers = "customers",
    rule_chains = "rule_chains",
    edge_management = "edge_management",
    edges = "edges",
    edge_instances = "edge_instances",
    rulechain_templates = "rulechain_templates",
    features = "features",
    otaUpdates = "otaUpdates",
    version_control = "version_control",
    api_usage = "api_usage",
    all_dashboard = "all_dashboard",
    group_dashboard = "group_dashboard",
    share_dashboard = "share_dashboard",
    all_device = "all_device",
    group_device = "group_device",
    all_customer = "all_customer",
    group_customer = "group_customer",
    users = "users",
    all_user = "all_user",
    group_user = "group_user",
    integrations_center = "integrations_center",
    integrations = "integrations",
    converters = "converters",
    role = "role",
    solution_template = "solution_template",
    group_asset = "group_asset",
    all_asset = "all_asset",
    white_labeling = "white_labeling",
    general_white_labeling = "general_white_labeling",
    custom_menu = "custom_menu",
    login = "login",
    mail_template = "mail_template",
    self_registration = "self_registration",
    scheduler = "scheduler"
}
export declare const menuSectionMap: Map<MenuId, MenuSection>;
export declare const buildUserMenu: (authState: AuthState, userPermission: UserPermissionsService) => Array<MenuSection>;
export declare const buildUserMenuWithCustom: (authState: AuthState, userPermission: UserPermissionsService, scope: CustomMenuType) => MenuSection[];
export declare const buildUserHome: (authState: AuthState, availableMenuSections: MenuSection[]) => Array<HomeSection>;
export declare const filterMenuReference: (authState: AuthState, reference: MenuReference) => boolean;
export declare const filterMenuWithPermission: (authState: AuthState, userPermissionService: UserPermissionsService, reference: MenuReference) => boolean;
