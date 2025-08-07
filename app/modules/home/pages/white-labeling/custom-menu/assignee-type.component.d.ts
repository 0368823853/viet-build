import { ChangeDetectorRef, SimpleChanges } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { UserService } from "@core/http/user.service";
import { CustomerService } from "@core/http/customer.service";
import { EntityType } from "@shared/models/entity-type.models";
import { TranslateService } from "@ngx-translate/core";
import { CustomMenuType } from "@shared/models/custom-menu.model";
/**
 * Create by ThieuNN on 23/05/2025
 * BKAV_FE_19, IOTT-2916: Làm giao diện
 */
export declare class AssigneeTypeComponent {
    private cdr;
    protected userService: UserService;
    protected customerService: CustomerService;
    protected translate: TranslateService;
    entityForm: UntypedFormGroup;
    currentScope: string;
    currentAssigneeType: string;
    assigneeTypeInit: string;
    assigneeOptions: {
        not_assign: {
            label: any;
            value: CustomMenuType;
        };
        all_tenant_users: {
            label: any;
            value: CustomMenuType;
        };
        all_customer_users: {
            label: any;
            value: CustomMenuType;
        };
        users_list: {
            label: any;
            value: CustomMenuType;
        };
        customer_list: {
            label: any;
            value: CustomMenuType;
        };
    };
    ngOnChanges(changes: SimpleChanges): void;
    assigneeOptionsForTenant: {
        label: any;
        value: CustomMenuType;
    }[];
    assigneeOptionsForCustomer: {
        label: any;
        value: CustomMenuType;
    }[];
    defaultAssigneeType: {
        label: any;
        value: CustomMenuType;
    };
    constructor(cdr: ChangeDetectorRef, userService: UserService, customerService: CustomerService, translate: TranslateService);
    ngOnInit(): void;
    resetAssignTo(): void;
    resetAssigneeType(): void;
    onChangeAssigneeType(value: string): void;
    protected readonly entityType: typeof EntityType;
    protected readonly CustomMenuType: typeof CustomMenuType;
}
