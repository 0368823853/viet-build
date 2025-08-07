import { OnInit } from '@angular/core';
import { ControlValueAccessor, UntypedFormBuilder, UntypedFormGroup, ValidationErrors, Validator } from '@angular/forms';
import { EntityKeyValueType, StringFilterPredicate, StringOperation } from '@shared/models/query/query.models';
export declare class StringFilterPredicateComponent implements ControlValueAccessor, Validator, OnInit {
    private fb;
    disabled: boolean;
    allowUserDynamicSource: boolean;
    onlyUserDynamicSource: boolean;
    valueTypeEnum: typeof EntityKeyValueType;
    stringFilterPredicateFormGroup: UntypedFormGroup;
    stringOperations: string[];
    stringOperationEnum: typeof StringOperation;
    stringOperationTranslations: Map<StringOperation, string>;
    private propagateChange;
    constructor(fb: UntypedFormBuilder);
    ngOnInit(): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState?(isDisabled: boolean): void;
    writeValue(predicate: StringFilterPredicate): void;
    validate(c: any): ValidationErrors;
    private updateModel;
}
