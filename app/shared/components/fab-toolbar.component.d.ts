import { AfterViewInit, ElementRef, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { _Constructor, CanColor, ThemePalette } from '@angular/material/core';
export declare type FabToolbarDirection = 'left' | 'right';
declare class MatFabToolbarBase {
    _elementRef: ElementRef;
    constructor(_elementRef: ElementRef);
}
declare const MatFabToolbarMixinBase: _Constructor<CanColor> & typeof MatFabToolbarBase;
export declare class FabTriggerDirective {
    private el;
    constructor(el: ElementRef<HTMLElement>);
}
export declare class FabActionsDirective implements OnInit {
    private el;
    constructor(el: ElementRef<HTMLElement>);
    ngOnInit(): void;
}
export declare class FabToolbarComponent extends MatFabToolbarMixinBase implements OnInit, OnDestroy, AfterViewInit, OnChanges {
    private el;
    private window;
    private fabToolbarResize$;
    isOpen: boolean;
    direction: FabToolbarDirection;
    color: ThemePalette;
    constructor(el: ElementRef<HTMLElement>, window: Window);
    ngOnInit(): void;
    ngOnDestroy(): void;
    ngAfterViewInit(): void;
    ngOnChanges(changes: SimpleChanges): void;
    private onFabToolbarResize;
    private triggerOpenClose;
}
export {};
