import { RequestConfig } from './http-utils';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { PageLink } from '@shared/models/page/page-link';
import { PageData } from '@shared/models/page/page-data';
import { Customer } from '@shared/models/customer.model';
export declare class CustomerService {
    private http;
    constructor(http: HttpClient);
    getCustomers(pageLink: PageLink, config?: RequestConfig): Observable<PageData<Customer>>;
    getCustomer(customerId: string, config?: RequestConfig): Observable<Customer>;
    saveCustomer(customer: Customer, config?: RequestConfig): Observable<Customer>;
    deleteCustomer(customerId: string, config?: RequestConfig): Observable<Object>;
    getAllCustomers(pageLink: PageLink, includeCustomers: boolean): Observable<PageData<Customer>>;
    saveCustomerHasGroup(customer: Customer, entityGroupIds?: string, config?: RequestConfig): Observable<Customer>;
    getCustomerInfo(customerId: string, config?: RequestConfig): Observable<Customer>;
    getCustomerCustomerInfors(customerId: string, pageLink: PageLink, includeCustomers: boolean, config?: RequestConfig): Observable<PageData<Customer>>;
    /**
     * Bkav HienDTk: them
     * @param pageLink
     * @param config
     */
    getCustomersAll(pageLink: PageLink, config?: RequestConfig): Observable<PageData<Customer>>;
    getUserCustomers(pageLink: PageLink, config?: RequestConfig): Observable<PageData<Customer>>;
}
