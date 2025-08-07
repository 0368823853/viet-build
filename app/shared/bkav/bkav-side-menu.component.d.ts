import { OnInit } from '@angular/core';
import { MenuService } from "@core/services/menu.service";
import { MenuSection } from "@core/services/menu.models";
export declare class BkavSideMenuComponent implements OnInit {
    private menuService;
    menuSections$: import("rxjs").Observable<MenuSection[]>;
    constructor(menuService: MenuService);
    trackByMenuSection(index: number, section: MenuSection): string;
    ngOnInit(): void;
}
