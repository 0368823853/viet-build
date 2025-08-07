import { HttpClient } from "@angular/common/http";
import { AuthService } from "@core/auth/auth.service";
import { RequestConfig } from "@core/http/http-utils";
import { Observable } from "rxjs";
import { CustomMenu, CustomMenuConfig } from "@shared/models/custom-menu.model";
import { PageLink } from "@shared/models/page/page-link";
import { PageData } from "@shared/models/page/page-data";
import { BaseData } from "@shared/models/base-data";
import { CustomMenuId } from "@shared/models/id/custom-menu-id";
export declare class CustomMenuService {
    private http;
    private authService;
    constructor(http: HttpClient, authService: AuthService);
    saveCustomMenu(customMenu: CustomMenu, config?: RequestConfig): Observable<CustomMenu>;
    getCustomMenu(pageLink: PageLink, config?: RequestConfig): Observable<PageData<CustomMenu>>;
    deleteCustomMenu(customMenuId: string, config?: RequestConfig): Observable<Object>;
    getAssignees(customMenuId: string, config?: RequestConfig): Observable<Array<BaseData<CustomMenuId>>>;
    updateAssignee(customMenu: CustomMenu, force: boolean, config?: RequestConfig): Observable<CustomMenu>;
    getCustomMenuInfoById(customMenuId: string, config?: RequestConfig): Observable<CustomMenu>;
    updateCustomMenuConfig(customMenuId: string, customMenuConfig: CustomMenuConfig, config?: RequestConfig): Observable<CustomMenuConfig>;
    getCustomMenuConfigById(customMenuId: string, config?: RequestConfig): Observable<CustomMenuConfig>;
    loadCustomMenuConfig(config?: RequestConfig): Observable<CustomMenuConfig>;
    updateCustomMenuName(customMenuId: string, name: string, config?: RequestConfig): Observable<Object>;
}
