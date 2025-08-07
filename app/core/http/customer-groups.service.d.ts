import { RequestConfig } from './http-utils';
import { Observable } from 'rxjs';
import { PageLink } from '@shared/models/page/page-link';
import { PageData } from '@shared/models/page/page-data';
import { Customer } from '@shared/models/customer.model';
import { EntityGroupModels } from "@shared/models/entity-group.models";
import { EntityGroupsService } from "@core/http/entity-groups.service";
export declare class CustomerGroupsService extends EntityGroupsService {
    getGroupCustomer(pageLink: PageLink): Observable<PageData<EntityGroupModels>>;
    getGroupCustomerByOwner(ownerType: string, ownerId: string, pageLink: PageLink): Observable<PageData<EntityGroupModels>>;
    getCustomersInGroup(pageLink: PageLink, id: string): Observable<PageData<Customer>>;
    saveCustomer(customer: Customer, ids: Array<string>, config?: RequestConfig): Observable<Customer>;
    deleteCustomer(customerId: string, config?: RequestConfig): Observable<Object>;
    getEntityGroupById(customerId: string, config?: RequestConfig): Observable<Customer>;
    saveEntityGroup(entityGroup: EntityGroupModels, config?: RequestConfig): Observable<EntityGroupModels>;
}
