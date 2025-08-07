import { BkavMenuLinkComponent } from './bkav-menu-link.component';
import { MenuSection } from "@core/services/menu.models";
import { Router } from "@angular/router";
export declare class BkavCustomMenuLinkComponent extends BkavMenuLinkComponent {
    private router;
    constructor(router: Router);
    /**
     * Bkav HuyenDTTk: #IOTT-623
     * Viết hàm xử lý cho TH [Dynamic Menu Widget] Thêm option 'Dashboard state id'. Check có dashboardStateId không:
     * -Có: (Là menu widget) thì gọi hàm callback và truyền dashboardStateId(của menuItem được click) cho MenuWidgetComponent(vì có WidgetContext) xử lý.
     * -Không: Logic mở path như cũ.
     */
    openLink(section: MenuSection): void;
}
