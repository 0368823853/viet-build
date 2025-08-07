import { ElementRef, OnChanges, OnDestroy, Renderer2, SimpleChanges, ViewContainerRef } from '@angular/core';
import { TbPopoverService } from '@shared/components/popover.service';
import { PopoverPlacement } from '@shared/components/popover.models';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
export declare class HelpPopupComponent implements OnChanges, OnDestroy {
    private viewContainerRef;
    private element;
    private sanitizer;
    private renderer;
    private popoverService;
    toggleHelpButton: ElementRef;
    toggleHelpTextButton: ElementRef;
    helpId: string;
    helpContent: string;
    triggerText: string;
    triggerStyle: string;
    helpPopupPlacement: PopoverPlacement;
    helpPopupStyle: {
        [klass: string]: any;
    };
    popoverVisible: boolean;
    popoverReady: boolean;
    hintMode: boolean;
    triggerSafeHtml: SafeHtml;
    textMode: boolean;
    constructor(viewContainerRef: ViewContainerRef, element: ElementRef<HTMLElement>, sanitizer: DomSanitizer, renderer: Renderer2, popoverService: TbPopoverService);
    ngOnChanges(changes: SimpleChanges): void;
    toggleHelp(): void;
    ngOnDestroy(): void;
}
