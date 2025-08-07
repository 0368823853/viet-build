import { AfterViewInit } from '@angular/core';
import { UntypedFormBuilder } from "@angular/forms";
import { EntityType } from "@shared/models/entity-type.models";
import { BaseData, HasId } from "@shared/models/base-data";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { CustomerService } from "@core/http/customer.service";
import { TenantService } from "@core/http/tenant.service";
import { EntityGroupInfo } from "@shared/models/entity-group.models";
import { TranslateService } from "@ngx-translate/core";
import { EntityGroupId } from "@shared/models/id/entity-group-id";
import { UserPermissionsService } from "@core/http/user-permissions.service";
export declare class ManageOwnerAndGroupComponent implements AfterViewInit {
    private fb;
    private store;
    private customerService;
    private tenantService;
    private translate;
    protected userPermission: UserPermissionsService;
    protected readonly EntityType: typeof EntityType;
    owner: BaseData<HasId>;
    ownerDefault: HasId;
    entityGroups: string[];
    groups: Array<BaseData<EntityGroupId>>;
    groupType: string;
    entityType: string;
    getDefaultOwner: boolean;
    ownerChanged: (entity: any) => void;
    groupChanged: (entities: any) => void;
    ownerLabelText: string;
    ownerRequiredText: string;
    groupLabelText: string;
    groupRequiredText: string;
    groupPlaceholderText: string;
    groupRequired: boolean;
    set ownerEntity(owner: BaseData<HasId>);
    set groupEntities(groups: Array<BaseData<EntityGroupId>>);
    usePadding: boolean;
    childGroupAutocomplete: any;
    childOwnerAutocomplete: any;
    constructor(fb: UntypedFormBuilder, store: Store<AppState>, customerService: CustomerService, tenantService: TenantService, translate: TranslateService, userPermission: UserPermissionsService);
    ngAfterViewInit(): void;
    ownerChange(owner: BaseData<HasId>): void;
    /**
     * Bkav HienDTk: set group IOTT-364
     * @param group
     */
    setGroup(group: EntityGroupInfo): void;
}
