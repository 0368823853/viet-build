import { EntityAutocompleteComponent } from "@shared/components/entity/entity-autocomplete.component";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { TranslateService } from "@ngx-translate/core";
import { EntityService } from "@core/http/entity.service";
import { UntypedFormBuilder } from "@angular/forms";
export declare class OwnerAutocompleteComponent extends EntityAutocompleteComponent {
    store: Store<AppState>;
    translate: TranslateService;
    entityService: EntityService;
    fb: UntypedFormBuilder;
    required: boolean;
    constructor(store: Store<AppState>, translate: TranslateService, entityService: EntityService, fb: UntypedFormBuilder);
}
