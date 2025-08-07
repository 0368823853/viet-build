/**
 * Create by NhatNT
 * Bkav NhatNT: BKAV_FE_20: IOTT-3051: [White Label - Login] Code giao diện
 */
export interface GeneralWhiteLabelParam {
    logoImageUrl?: string | null;
    logoImageHeight?: number | null;
    appTitle?: string | null;
    favicon?: FaviconParam;
    paletteSettings?: PaletteSettings;
    customCss?: string | null;
    hideConnectivityDialog?: boolean | null;
    showNameVersion?: boolean | null;
    platformName?: string | null;
    platformVersion?: string | null;
}
export interface FaviconParam {
    url?: string | null;
}
export interface PaletteSettings {
    primaryPalette?: Palette;
    accentPalette?: Palette;
}
export interface Palette {
    type: PaletteType;
    colors?: {
        [key: string]: string;
    } | null;
    extends?: PaletteType | null;
}
export declare enum PaletteType {
    RED = "red",
    PINK = "pink",
    PURPLE = "purple",
    DEEP_PURPLE = "deep-purple",
    INDIGO = "indigo",
    BLUE = "blue",
    LIGHT_BLUE = "light-blue",
    CYAN = "cyan",
    TEAL = "teal",
    GREEN = "green",
    LIGHT_GREEN = "light-green",
    LIME = "lime",
    YELLOW = "yellow",
    AMBER = "amber",
    ORANGE = "orange",
    DEEP_ORANGE = "deep-orange",
    BROWN = "brown",
    GREY = "grey",
    BLUE_GREY = "deep-grey",
    CUSTOM = "custom"
}
export interface DomainId {
    entityType: string;
    id: string | null;
}
export interface LoginWhiteLabelParam extends GeneralWhiteLabelParam {
    pageBackgroundColor?: string | null;
    darkForeground: boolean | null;
    domainId?: DomainId;
    baseUrl?: string | null;
    prohibitDifferentUrl: boolean;
}
export declare enum MailTemplateType {
    ACCOUNT_ACTIVATED = "accountActivated",
    ACTIVATION = "activation",
    ACCOUNT_LOCKOUT = "accountLockout",
    PASSWORD_WAS_RESET = "passwordWasReset",
    RESET_PASSWORD = "resetPassword",
    TEST = "test",
    TWO_FA_VERIFICATION = "twoFaVerification",
    USAGE_STATE_DISABLED = "usageStateDisabled",
    USAGE_STATE_ENABLED = "usageStateEnabled",
    USAGE_STATE_WARNING = "usageStateWarning",
    BODY = "body",
    SUBJECT = "subject",
    TEMPLATE_KEY = "templateKey"
}
export interface WhiteLabelingSettings {
    useSystemTemplate: boolean;
    mailTemplates: MailTemplates;
}
export interface MailTemplateContent {
    subject: string;
    body: string;
}
export interface MailTemplates {
    [templateKey: string]: MailTemplateContent;
}
export interface WhiteLabeling {
    id?: string;
    tenantId: {
        entityType: string;
        id: string;
    };
    customerId?: any;
    settings: WhiteLabelingSettings;
}
