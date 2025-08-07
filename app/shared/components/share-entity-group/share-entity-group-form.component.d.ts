import { UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { EntityType } from "@shared/models/entity-type.models";
import { EntityId } from "@shared/models/id/entity-id";
import { EntityGroupsService } from "@core/http/entity-groups.service";
import { BaseData } from "@shared/models/base-data";
export declare class ShareEntityGroupFormComponent {
    private fb;
    private entityGroupService;
    shareEntityFormGroup: UntypedFormGroup;
    entityType: typeof EntityType;
    customer: EntityId;
    userGroup: EntityId;
    childGroupAutocomplete: any;
    constructor(fb: UntypedFormBuilder, entityGroupService: EntityGroupsService);
    /**
     * Bkav HienDTk: get customer
     * @param customer
     */
    getCustomer(customer: BaseData<EntityId>): void;
    setGroupSelection(): void;
    onAllUserChange(): void;
    /**
     * Bkav HienDTk: get user group
     * @param userGroup
     */
    getUser(userGroup: BaseData<EntityId>): void;
    /**
     * Bkav HienDTk: share entity group
     * @param entityGroupId
     */
    shareEntityGroup(entityGroupId: string): import("rxjs").Observable<import("@shared/models/entity-group.models").EntityGroupModels>;
}
