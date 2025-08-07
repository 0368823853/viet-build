import { EventEmitter, OnDestroy, OnInit } from '@angular/core';
import { ControlValueAccessor, FormBuilder, FormGroup } from '@angular/forms';
import { AliasFilterType, EntityAliasFilter } from '@shared/models/alias.models';
import { AliasEntityType, EntityType } from '@shared/models/entity-type.models';
import { TranslateService } from '@ngx-translate/core';
import { EntityService } from '@core/http/entity.service';
import { EntitySearchDirection } from '@shared/models/relation.models';
/**
 * Bkav HoanNTH BKAV_FE_6: form filter copy từ entity-filter.component.ts
 * Do entity-filter.component.ts ở home-components.module.ts nên widget-settings.module.ts không import được => copy sang share module để dùng được
 */
export declare class WidgetEntityFilterComponent implements ControlValueAccessor, OnInit, OnDestroy {
    private translate;
    private entityService;
    private fb;
    disabled: boolean;
    allowedEntityTypes: Array<EntityType | AliasEntityType>;
    resolveMultiple: boolean;
    resolveMultipleChanged: EventEmitter<boolean>;
    entityFilterFormGroup: FormGroup;
    filterFormGroup: FormGroup;
    aliasFilterTypes: Array<AliasFilterType>;
    listEntityTypes: Array<EntityType | AliasEntityType>;
    aliasFilterType: typeof AliasFilterType;
    aliasFilterTypeTranslations: Map<AliasFilterType, string>;
    entityType: typeof EntityType;
    directionTypes: string[];
    directionTypeTranslations: Map<EntitySearchDirection, string>;
    directionTypeEnum: typeof EntitySearchDirection;
    private propagateChange;
    private destroy$;
    private subscriptions;
    constructor(translate: TranslateService, entityService: EntityService, fb: FormBuilder);
    ngOnInit(): void;
    ngOnDestroy(): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState?(isDisabled: boolean): void;
    writeValue(filter: EntityAliasFilter): void;
    private updateFilterFormGroup;
    private filterTypeChanged;
    private updateModel;
}
