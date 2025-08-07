import { ChangeDetectorRef } from '@angular/core';
import { EntityComponent } from "@home/components/entity/entity.component";
import { SolutionTemplateModels } from "@shared/models/solution-template.models";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { TranslateService } from "@ngx-translate/core";
import { EntityTableConfig } from "@home/models/entity/entities-table-config.models";
import { UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
/**
 * Create by HoanNTh 15/01/2024
 */
export declare class SolutionTemplateComponent extends EntityComponent<SolutionTemplateModels> {
    protected store: Store<AppState>;
    protected translate: TranslateService;
    protected entityValue: SolutionTemplateModels;
    protected entitiesTableConfigValue: EntityTableConfig<SolutionTemplateModels>;
    fb: UntypedFormBuilder;
    protected cd: ChangeDetectorRef;
    constructor(store: Store<AppState>, translate: TranslateService, entityValue: SolutionTemplateModels, entitiesTableConfigValue: EntityTableConfig<SolutionTemplateModels>, fb: UntypedFormBuilder, cd: ChangeDetectorRef);
    buildForm(entity: SolutionTemplateModels): UntypedFormGroup;
    updateForm(entity: SolutionTemplateModels): void;
}
