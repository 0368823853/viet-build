import { ChangeDetectorRef } from '@angular/core';
import { EntityComponent } from "@home/components/entity/entity.component";
import { CustomMenu, CustomMenuType } from "@shared/models/custom-menu.model";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { TranslateService } from "@ngx-translate/core";
import { EntityTableConfig } from "@home/models/entity/entities-table-config.models";
import { UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { Authority } from "@shared/models/authority.enum";
import { AssigneeTypeComponent } from './assignee-type.component';
/**
 * Create by ThieuNN on 23/05/2025
 * BKAV_FE_19, IOTT-2916: Làm giao diện
 */
export declare class CustomMenuComponent extends EntityComponent<CustomMenu> {
    protected store: Store<AppState>;
    protected translate: TranslateService;
    protected entityValue: CustomMenu;
    protected entitiesTableConfigValue: EntityTableConfig<CustomMenu>;
    fb: UntypedFormBuilder;
    protected cd: ChangeDetectorRef;
    scopeOptions: {
        label: string;
        value: CustomMenuType;
    }[];
    currentScope: string;
    assigneeTypeComponent: AssigneeTypeComponent;
    authUser: any;
    constructor(store: Store<AppState>, translate: TranslateService, entityValue: CustomMenu, entitiesTableConfigValue: EntityTableConfig<CustomMenu>, fb: UntypedFormBuilder, cd: ChangeDetectorRef);
    ngOnInit(): void;
    buildForm(entity: CustomMenu): UntypedFormGroup;
    updateForm(): void;
    onScopeChange(value: string): void;
    protected readonly Authority: typeof Authority;
}
