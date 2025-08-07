import { OnInit } from '@angular/core';
import { ControlValueAccessor, UntypedFormBuilder, UntypedFormGroup, ValidationErrors, Validator } from '@angular/forms';
import { EntityKeyValueType, JsonFilterPredicate, JsonOperation } from '@shared/models/query/query.models';
export declare class JsonFilterPredicateComponent implements ControlValueAccessor, Validator, OnInit {
    private fb;
    disabled: boolean;
    allowUserDynamicSource: boolean;
    onlyUserDynamicSource: boolean;
    valueTypeEnum: typeof EntityKeyValueType;
    jsonFilterPredicateFormGroup: UntypedFormGroup;
    jsonOperations: string[];
    jsonOperationEnum: typeof JsonOperation;
    jsonOperationTranslationMap: Map<JsonOperation, string>;
    private propagateChange;
    constructor(fb: UntypedFormBuilder);
    ngOnInit(): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState?(isDisabled: boolean): void;
    writeValue(predicate: JsonFilterPredicate): void;
    validate(c: any): ValidationErrors;
    private updateModel;
}
