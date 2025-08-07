import { ElementRef, OnDestroy, Renderer2 } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
export declare class EllipsisChipListDirective implements OnDestroy {
    private el;
    private renderer;
    private translate;
    private window;
    chipsValue: string[];
    private destroy$;
    private intersectionObserver;
    set chips(value: string[]);
    constructor(el: ElementRef, renderer: Renderer2, translate: TranslateService, window: Window);
    private observeIntersection;
    private adjustChips;
    private applyMaxChipTextWidth;
    ngOnDestroy(): void;
}
