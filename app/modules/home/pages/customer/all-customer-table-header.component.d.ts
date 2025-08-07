import { EntityTableHeaderComponent } from "@home/components/entity/entity-table-header.component";
import { Customer } from "@shared/models/customer.model";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { BkavCustomersTableConfigResolver } from "@home/pages/customer/bkav-customers-table-config.resolver";
export declare class AllCustomerTableHeaderComponent extends EntityTableHeaderComponent<Customer> {
    protected store: Store<AppState>;
    private resolver;
    constructor(store: Store<AppState>, resolver: BkavCustomersTableConfigResolver);
    includeCustomeChange(include: boolean): void;
}
