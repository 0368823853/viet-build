import { BaseData } from "@shared/models/base-data";
import { EntityId } from "@shared/models/id/entity-id";
import { EntityAutocompleteComponent } from "@shared/components/entity/entity-autocomplete.component";
/**
 * Create by HienDTk on 31/05/2023
 * autocomplete do du lieu downlink vao view
 */
export declare class IntegrationDownlinkAutocompleteComponent extends EntityAutocompleteComponent {
    condition(item: BaseData<EntityId>): boolean;
}
