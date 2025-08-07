import { AfterViewInit } from '@angular/core';
import { EntityType } from "@shared/models/entity-type.models";
import { BaseData, HasId } from "@shared/models/base-data";
import { UntypedFormBuilder } from "@angular/forms";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { CustomerService } from "@core/http/customer.service";
import { TenantService } from "@core/http/tenant.service";
import { TranslateService } from "@ngx-translate/core";
import { PermissionInfo } from "@shared/models/roles.models";
/**
 * Bkav HoanNTh: IOTT-570: component cho phép chọn owner -> group trong customer -> entity trong group
 * @param group
 */
export declare class AutocompleteOwnerAndGroupComponent implements AfterViewInit {
    private fb;
    private store;
    private customerService;
    private tenantService;
    private translate;
    ownerLabelText: string;
    ownerRequiredText: string;
    groupLabelText: string;
    groupRequiredText: string;
    groupPlaceholderText: string;
    groupType: string;
    entityType: string;
    owner: BaseData<HasId>;
    group: BaseData<HasId>;
    setDefaultOwner: boolean;
    setDefaultGroup: boolean;
    ownerChanged: (entity: any) => void;
    childGroupAutocomplete: any;
    childOwnerAutocomplete: any;
    constructor(fb: UntypedFormBuilder, store: Store<AppState>, customerService: CustomerService, tenantService: TenantService, translate: TranslateService);
    ngAfterViewInit(): void;
    /**
     * Bkav HienDTk: them
     * @param owner
     */
    ownerChange(owner: BaseData<HasId>): void;
    groupChange(group: BaseData<HasId>): void;
    protected readonly EntityType: typeof EntityType;
    /**
     * set default cho view IOTT-991
     * @param owner
     */
    setDefaultOwnerAndgroup(owner: PermissionInfo): void;
}
