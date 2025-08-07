import { OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MenuSection } from '@core/services/menu.models';
export declare class MenuLinkComponent implements OnInit {
    private router;
    section: MenuSection;
    routerLink: string;
    queryParams: {
        [key: string]: any;
    };
    constructor(router: Router);
    ngOnInit(): void;
}
