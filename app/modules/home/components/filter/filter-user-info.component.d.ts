import { OnInit } from '@angular/core';
import { ControlValueAccessor } from '@angular/forms';
import { BooleanOperation, EntityKeyValueType, JsonOperation, KeyFilterPredicateUserInfo, NumericOperation, StringOperation } from '@shared/models/query/query.models';
import { MatDialog } from '@angular/material/dialog';
export declare class FilterUserInfoComponent implements ControlValueAccessor, OnInit {
    private dialog;
    disabled: boolean;
    key: string;
    operation: StringOperation | BooleanOperation | NumericOperation | JsonOperation;
    valueType: EntityKeyValueType;
    private propagateChange;
    private keyFilterPredicateUserInfo;
    constructor(dialog: MatDialog);
    ngOnInit(): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState?(isDisabled: boolean): void;
    writeValue(keyFilterPredicateUserInfo: KeyFilterPredicateUserInfo): void;
    openFilterUserInfoDialog(): void;
    private updateModel;
}
