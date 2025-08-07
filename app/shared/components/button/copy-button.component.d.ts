import { ChangeDetectorRef, EventEmitter } from '@angular/core';
import { ClipboardService } from 'ngx-clipboard';
import { TooltipPosition } from '@angular/material/tooltip';
import { TranslateService } from '@ngx-translate/core';
import { ThemePalette } from '@angular/material/core';
export declare class CopyButtonComponent {
    private clipboardService;
    private translate;
    private cd;
    private timer;
    copied: boolean;
    copyText: string;
    disabled: boolean;
    mdiIcon: string;
    icon: string;
    tooltipText: string;
    tooltipPosition: TooltipPosition;
    style: {
        [key: string]: any;
    };
    color: ThemePalette;
    miniButton: boolean;
    successCopied: EventEmitter<string>;
    constructor(clipboardService: ClipboardService, translate: TranslateService, cd: ChangeDetectorRef);
    copy($event: Event): void;
    get matTooltipText(): string;
    get matTooltipPosition(): TooltipPosition;
}
