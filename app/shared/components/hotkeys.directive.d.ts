import { ElementRef, OnDestroy, OnInit } from '@angular/core';
import { Hotkey } from 'angular2-hotkeys';
import { TbCheatSheetComponent } from '@shared/components/cheatsheet.component';
export declare class TbHotkeysDirective implements OnInit, OnDestroy {
    private elementRef;
    hotkeys: Hotkey[];
    cheatSheet: TbCheatSheetComponent;
    private mousetrap;
    private hotkeysList;
    private preventIn;
    constructor(elementRef: ElementRef);
    ngOnInit(): void;
    private bindEvent;
    ngOnDestroy(): void;
}
