import { ChangeDetectorRef, OnInit, QueryList } from '@angular/core';
import { UntypedFormArray, UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { WidgetContext } from "@home/models/widget-component.models";
import { ItemInputExpandedFormComponent } from "@home/components/widget/lib/item-input-expanded-form.component";
import { Datasource } from "@shared/models/widget.models";
import { BaseData } from "@shared/models/base-data";
import { EntityId } from "@shared/models/id/entity-id";
import { DeviceProfileService } from "@core/http/device-profile.service";
/**
 * Bkav HoanNTH: IOTT-1917: Form hiển thị nút add, khi click nút add thì hiển thị view theo datasource
 */
export declare class ItemsInputDetailFormComponent implements OnInit {
    private store;
    private fb;
    private cdr;
    private deviceProfileService;
    itemsInputDetailForm: UntypedFormGroup;
    private destroy$;
    disabled: boolean;
    ctx: WidgetContext;
    entityAliasId: string;
    datasources: Datasource[];
    isRelationEntity: boolean;
    itemInputExpandedForms: QueryList<ItemInputExpandedFormComponent>;
    private propagateChange;
    constructor(store: Store<AppState>, fb: UntypedFormBuilder, cdr: ChangeDetectorRef, deviceProfileService: DeviceProfileService);
    ngOnInit(): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    writeValue(entities: BaseData<EntityId>[]): void;
    removeItem(index: number): void;
    addItem(): void;
    get itemsFormArray(): UntypedFormArray;
    onDataUpdated(): void;
    saveForm(): void;
    entityRelation(entity: any): void;
    private addForm;
    validate(): boolean;
    isDisable(): boolean;
}
