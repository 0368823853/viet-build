import { ElementRef, OnDestroy, OnInit } from '@angular/core';
import { Hotkey, HotkeysService } from 'angular2-hotkeys';
export declare class TbCheatSheetComponent implements OnInit, OnDestroy {
    private elementRef;
    private hotkeysService;
    helpVisible: boolean;
    title: string;
    hotkeys: Hotkey[];
    hotkeysList: Hotkey[];
    private mousetrap;
    constructor(elementRef: ElementRef, hotkeysService: HotkeysService);
    ngOnInit(): void;
    setHotKeys(hotkeys: Hotkey[]): void;
    toggleCheatSheet(): void;
    ngOnDestroy(): void;
}
