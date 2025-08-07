import { ElementRef, EventEmitter, OnChanges, OnDestroy, Renderer2, SimpleChanges } from '@angular/core';
import { Overlay } from '@angular/cdk/overlay';
import { DomSanitizer, SafeStyle } from '@angular/platform-browser';
export declare class FullscreenDirective implements OnChanges, OnDestroy {
    elementRef: ElementRef;
    private renderer;
    private sanitizer;
    private overlay;
    fullscreenValue: boolean;
    private overlayRef;
    private parentElement;
    fullscreen: boolean;
    fullscreenElement: HTMLElement;
    fullscreenBackgroundStyle: {
        [klass: string]: any;
    };
    fullscreenBackgroundImage: SafeStyle | string;
    fullscreenChanged: EventEmitter<boolean>;
    constructor(elementRef: ElementRef, renderer: Renderer2, sanitizer: DomSanitizer, overlay: Overlay);
    ngOnChanges(changes: SimpleChanges): void;
    ngOnDestroy(): void;
    enterFullscreen(): void;
    private setStyle;
    exitFullscreen(): void;
}
