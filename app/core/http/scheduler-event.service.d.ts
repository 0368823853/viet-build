import { HttpClient } from "@angular/common/http";
import { RequestConfig } from "@core/http/http-utils";
import { Observable } from "rxjs";
import { SchedulerEvent, SchedulerEventWithCustomerInfo } from '@app/shared/models/scheduler-event.models';
import { PageData, PageLink } from '@app/shared/public-api';
export declare class SchedulerEventService {
    private http;
    constructor(http: HttpClient);
    getPagedSchedulerEvents(pageLink: PageLink, type?: string, config?: RequestConfig): Observable<PageData<SchedulerEventWithCustomerInfo>>;
    getSchedulerEvents(type?: string, config?: RequestConfig): Observable<Array<SchedulerEventWithCustomerInfo>>;
    getSchedulerEventById(schedulerEventId: string, config?: RequestConfig): Observable<SchedulerEvent>;
    enableSchedulerEvent(schedulerEventId: string, enableValue: boolean, config?: RequestConfig): Observable<SchedulerEvent>;
    deleteSchedulerEvent(schedulerEventId: string, config?: RequestConfig): Observable<any>;
    saveSchedulerEvent(schedulerEvent: SchedulerEvent, config?: RequestConfig): Observable<SchedulerEvent>;
}
