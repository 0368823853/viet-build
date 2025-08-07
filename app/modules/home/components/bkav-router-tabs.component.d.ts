import { RouterTabsComponent } from "@home/components/router-tabs.component";
import { ActivatedRoute } from "@angular/router";
import { MenuSection } from "@core/services/menu.models";
export declare class BkavRouterTabsComponent extends RouterTabsComponent {
    urlRouter: Array<string>;
    ngOnInit(): void;
    protected buildTabs(activatedRoute: ActivatedRoute, sections: MenuSection[]): Array<MenuSection>;
}
