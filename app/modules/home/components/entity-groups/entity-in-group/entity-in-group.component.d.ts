import { ChangeDetectorRef } from '@angular/core';
import { ContactBasedComponent } from "@home/components/entity/contact-based.component";
import { Customer } from "@shared/models/customer.model";
import { UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { TranslateService } from "@ngx-translate/core";
import { EntityTableConfig } from "@home/models/entity/entities-table-config.models";
import { CountryData } from "@shared/models/country.models";
export declare class EntityInGroupComponent extends ContactBasedComponent<Customer> {
    protected store: Store<AppState>;
    protected translate: TranslateService;
    protected entityValue: Customer;
    protected entitiesTableConfigValue: EntityTableConfig<Customer>;
    protected fb: UntypedFormBuilder;
    protected cd: ChangeDetectorRef;
    protected countryData: CountryData;
    constructor(store: Store<AppState>, translate: TranslateService, entityValue: Customer, entitiesTableConfigValue: EntityTableConfig<Customer>, fb: UntypedFormBuilder, cd: ChangeDetectorRef, countryData: CountryData);
    buildEntityForm(entity: Customer): UntypedFormGroup;
    updateEntityForm(entity: Customer): void;
}
