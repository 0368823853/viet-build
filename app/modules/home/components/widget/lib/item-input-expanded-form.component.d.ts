import { EventEmitter, OnInit } from '@angular/core';
import { UntypedFormBuilder } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { WidgetContext } from "@home/models/widget-component.models";
import { ItemInputDetailFormWidgetComponent } from "@home/components/widget/lib/item-input-detail-form-widget.component";
import { Datasource } from "@shared/models/widget.models";
/**
 * Bkav HoanNTH: IOTT-1917: Form hiển thị view theo datasource có expanded
 */
export declare class ItemInputExpandedFormComponent implements OnInit {
    private fb;
    dialog: MatDialog;
    disabled: boolean;
    removeAlarm: EventEmitter<any>;
    separatorKeysCodes: number[];
    expanded: boolean;
    ctx: WidgetContext;
    datasource: Datasource;
    isRelationEntity: boolean;
    index: number;
    itemInputDetailFrom: ItemInputDetailFormWidgetComponent;
    constructor(fb: UntypedFormBuilder, dialog: MatDialog);
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    writeValue(attr: any): void;
    setDisabledState(isDisabled: boolean): void;
    ngOnInit(): void;
    onDataUpdated(): void;
    saveForm(): void;
    entityRelation(entity: any): void;
    getLabel(): number;
}
