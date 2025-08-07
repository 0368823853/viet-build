import { EntityAutocompleteComponent } from "@shared/components/entity/entity-autocomplete.component";
import { UntypedFormBuilder } from "@angular/forms";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { TranslateService } from "@ngx-translate/core";
import { EntityService } from "@core/http/entity.service";
import { OwnerService } from "@core/http/owner.service";
export declare class CustomerOwnerAutocompleteComponent extends EntityAutocompleteComponent {
    store: Store<AppState>;
    translate: TranslateService;
    entityService: EntityService;
    fb: UntypedFormBuilder;
    private ownerService;
    required: boolean;
    constructor(store: Store<AppState>, translate: TranslateService, entityService: EntityService, fb: UntypedFormBuilder, ownerService: OwnerService);
    /**
     * Bkav HienDTk: query xuong db va update giao dien
     */
    selectDefaultEntityIfNeeded(): void;
}
