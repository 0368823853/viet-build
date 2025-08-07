import { RequestConfig } from './http-utils';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { PageLink } from '@shared/models/page/page-link';
import { PageData } from '@shared/models/page/page-data';
import { Dashboard, DashboardInfo, DashboardInfoHasGroup, HomeDashboard, HomeDashboardInfo } from '@shared/models/dashboard.models';
import { Router } from '@angular/router';
import { IDashboardComponent } from "@home/models/dashboard-component.models";
export declare class DashboardService {
    private http;
    private router;
    private window;
    stDiffObservable: Observable<number>;
    currentUrl: string;
    private parentDashboardSubject;
    parentDashboard$: Observable<IDashboardComponent>;
    constructor(http: HttpClient, router: Router, window: Window);
    getTenantDashboards(pageLink: PageLink, config?: RequestConfig): Observable<PageData<DashboardInfo>>;
    getTenantDashboardsByTenantId(tenantId: string, pageLink: PageLink, config?: RequestConfig): Observable<PageData<DashboardInfo>>;
    getCustomerDashboards(customerId: string, pageLink: PageLink, config?: RequestConfig): Observable<PageData<DashboardInfo>>;
    getDashboard(dashboardId: string, config?: RequestConfig): Observable<Dashboard>;
    exportDashboard(dashboardId: string, config?: RequestConfig): Observable<Dashboard>;
    getDashboardInfo(dashboardId: string, config?: RequestConfig): Observable<DashboardInfo>;
    saveDashboard(dashboard: Dashboard, entityGroupIds?: string, config?: RequestConfig): Observable<Dashboard>;
    deleteDashboard(dashboardId: string, config?: RequestConfig): Observable<Object>;
    assignDashboardToCustomer(customerId: string, dashboardId: string, config?: RequestConfig): Observable<Dashboard>;
    unassignDashboardFromCustomer(customerId: string, dashboardId: string, config?: RequestConfig): Observable<Object>;
    makeDashboardPublic(dashboardId: string, config?: RequestConfig): Observable<Dashboard>;
    makeDashboardPrivate(dashboardId: string, config?: RequestConfig): Observable<Dashboard>;
    updateDashboardCustomers(dashboardId: string, customerIds: Array<string>, config?: RequestConfig): Observable<Dashboard>;
    addDashboardCustomers(dashboardId: string, customerIds: Array<string>, config?: RequestConfig): Observable<Dashboard>;
    removeDashboardCustomers(dashboardId: string, customerIds: Array<string>, config?: RequestConfig): Observable<Dashboard>;
    getHomeDashboard(config?: RequestConfig): Observable<HomeDashboard>;
    getTenantHomeDashboardInfo(config?: RequestConfig): Observable<HomeDashboardInfo>;
    setTenantHomeDashboardInfo(homeDashboardInfo: HomeDashboardInfo, config?: RequestConfig): Observable<any>;
    getPublicDashboardLink(dashboard: DashboardInfo): string | null;
    getServerTimeDiff(): Observable<number>;
    getEdgeDashboards(edgeId: string, pageLink: PageLink, type?: string, config?: RequestConfig): Observable<PageData<DashboardInfo>>;
    assignDashboardToEdge(edgeId: string, dashboardId: string, config?: RequestConfig): Observable<Dashboard>;
    unassignDashboardFromEdge(edgeId: string, dashboardId: string, config?: RequestConfig): Observable<Object>;
    getAllDashboardInfos(pageLink: PageLink, includeCustomers: boolean): Observable<PageData<DashboardInfoHasGroup>>;
    getDashboardsInGroup(groupId: string, pageLink: PageLink, config?: RequestConfig): Observable<PageData<DashboardInfo>>;
    getDashboardInfoHasGroup(dashboardId: string, config?: RequestConfig): Observable<DashboardInfo>;
    /**
     * Bkav HienDTk: get dashboard by solutionId - IOTT-1345
     * @param solutionId
     * @param pageLink
     * @param config
     */
    getDashboardBySolutionId(solutionId: string, pageLink: PageLink, config?: RequestConfig): Observable<PageData<DashboardInfo>>;
    /**Bkav HuyenDTTk: #IOTT-1852
     * Cập nhật giá trị parentDashboard, BehaviorSubject phát parentDashboard cho các Subscriber.
     */
    setParentDashboard(parentDashboard: IDashboardComponent): void;
    getUserDashboards(pageLink: PageLink, userId: string, config?: RequestConfig): Observable<PageData<DashboardInfo>>;
}
