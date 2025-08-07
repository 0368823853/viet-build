import { AfterViewInit, ElementRef, EventEmitter, OnInit } from '@angular/core';
import { MatFormFieldAppearance } from '@angular/material/form-field';
import { ControlValueAccessor, UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { Observable, Subject } from 'rxjs';
import { Store } from '@ngrx/store';
import { AppState } from '@app/core/core.state';
import { TranslateService } from '@ngx-translate/core';
import { AliasEntityType, EntityType } from '@shared/models/entity-type.models';
import { BaseData } from '@shared/models/base-data';
import { EntityId } from '@shared/models/id/entity-id';
import { EntityService } from '@core/http/entity.service';
export declare class EntityAutocompleteComponent implements ControlValueAccessor, OnInit, AfterViewInit {
    protected store: Store<AppState>;
    translate: TranslateService;
    protected entityService: EntityService;
    protected fb: UntypedFormBuilder;
    selectEntityFormGroup: UntypedFormGroup;
    modelValue: string | EntityId | null;
    entityTypeValue: EntityType | AliasEntityType;
    entitySubtypeValue: string;
    entityText: string;
    noEntitiesMatchingText: string;
    notFoundEntities: string;
    entityRequiredText: string;
    filteredEntities: Observable<Array<BaseData<EntityId>>>;
    searchText: string;
    entityURL: string;
    protected dirty: boolean;
    protected refresh$: Subject<BaseData<EntityId>[]>;
    protected propagateChange: (v: any) => void;
    set entityType(entityType: EntityType);
    set entitySubtype(entitySubtype: string);
    excludeEntityIds: Array<string>;
    labelText: string;
    requiredText: string;
    useFullEntityId: boolean;
    appearance: MatFormFieldAppearance;
    required: boolean;
    disabled: boolean;
    entityChanged: EventEmitter<BaseData<EntityId>>;
    entityInput: ElementRef;
    get requiredErrorText(): string;
    get label(): string;
    constructor(store: Store<AppState>, translate: TranslateService, entityService: EntityService, fb: UntypedFormBuilder);
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    ngOnInit(): void;
    ngAfterViewInit(): void;
    load(): void;
    getCurrentEntity(): BaseData<EntityId> | null;
    setDisabledState(isDisabled: boolean): void;
    writeValue(value: string | EntityId | null): Promise<void>;
    onFocus(): void;
    reset(): void;
    updateView(value: string | null, entity: BaseData<EntityId> | null): void;
    fetchEntities(searchText?: string): Observable<Array<BaseData<EntityId>>>;
    textIsNotEmpty(text: string): boolean;
    clear(): void;
    checkEntityType(entityType: EntityType | AliasEntityType): EntityType;
    /**
     * ------------------------------------------------ Bkav -------------------------------------------------------------
     */
    otherOption: Array<any>;
    attributes: string;
    optionDisplayOtherFn: (option?: any) => string | undefined;
    displayEntityFn: (entity?: BaseData<EntityId>) => string | undefined;
    optionDisplayEntityFn: (entity?: BaseData<EntityId>) => string | undefined;
    valueFormat: (value: any) => any;
    set filterAttributes(attribute: string);
    /**
     * HienDTk: them dieu kien loc item
     * @param item
     */
    condition(item: BaseData<EntityId>): boolean;
}
