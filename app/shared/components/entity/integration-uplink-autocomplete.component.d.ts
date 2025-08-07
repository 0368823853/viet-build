import { EntityAutocompleteComponent } from "@shared/components/entity/entity-autocomplete.component";
import { BaseData } from "@shared/models/base-data";
import { EntityId } from "@shared/models/id/entity-id";
/**
 * Create by HienDTk on 31/05/2023
 * autocomplete do du lieu uplink vao view
 */
export declare class IntegrationUplinkAutocompleteComponent extends EntityAutocompleteComponent {
    required: boolean;
    condition(item: BaseData<EntityId>): boolean;
}
