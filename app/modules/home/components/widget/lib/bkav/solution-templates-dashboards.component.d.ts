import { OnInit } from '@angular/core';
import { DashboardService, UtilsService } from '@app/core/public-api';
import { DashboardInfo, PageData, PageLink } from '@app/shared/public-api';
import { Observable } from 'rxjs';
export declare class SolutionTemplatesDashboardsComponent implements OnInit {
    private dashboardService;
    private utils;
    columns: number;
    rowHeight: string;
    gutterSize: string;
    dashboards: Observable<Array<DashboardInfo>>;
    defaultImage: string;
    constructor(dashboardService: DashboardService, utils: UtilsService);
    ngOnInit(): void;
    /**
     * Bkav HuyenDTTk: #IOTT-700: Lấy về danh sách Dashboard.
     */
    fetchDashboards(): Observable<Array<DashboardInfo>>;
    getDashboards(pageLink: PageLink): Observable<PageData<DashboardInfo>>;
    /**
     * Bkav HuyenDTTk: #IOTT-700: Kiểm tra image có phải base64 không
     */
    isBase64Image(image: string): boolean;
    getCustomTranslationText(value: any): string;
}
