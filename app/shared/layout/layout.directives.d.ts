import { LayoutAlignDirective, LayoutDirective, LayoutGapDirective, ShowHideDirective } from '@angular/flex-layout';
export declare const TbBreakPointsProvider: {
    provide: import("@angular/core").InjectionToken<import("@angular/flex-layout").BreakPoint | import("@angular/flex-layout").BreakPoint[]>;
    useValue: {
        alias: string;
        mediaQuery: string;
        priority: number;
    }[];
    multi: boolean;
};
export declare class MdLgLayoutDirective extends LayoutDirective {
    protected inputs: string[];
}
export declare class MdLgLayoutAlignDirective extends LayoutAlignDirective {
    protected inputs: string[];
}
export declare class MdLgLayoutGapDirective extends LayoutGapDirective {
    protected inputs: string[];
}
export declare class MdLgShowHideDirective extends ShowHideDirective {
    protected inputs: string[];
}
export declare class GtMdLgLayoutDirective extends LayoutDirective {
    protected inputs: string[];
}
export declare class GtMdLgLayoutAlignDirective extends LayoutAlignDirective {
    protected inputs: string[];
}
export declare class GtMdLgLayoutGapDirective extends LayoutGapDirective {
    protected inputs: string[];
}
export declare class GtMdLgShowHideDirective extends ShowHideDirective {
    protected inputs: string[];
}
