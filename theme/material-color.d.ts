/**
 * BKAV KienNTm: IOTB-8753: [White-label] Bổ sung giao diện custom primary/accent palette
 */
export type Shade = {
    50: string;
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;
    600: string;
    700: string;
    800: string;
    900: string;
    A100: string;
    A200: string;
    A400: string;
    A700: string;
};
export type ColorEntry = {
    name: string;
    type: string;
    shades: Shade;
};
export declare const MATERIAL_COLORS: ColorEntry[];
