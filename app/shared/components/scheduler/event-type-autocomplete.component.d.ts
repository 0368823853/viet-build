import { ElementRef, OnInit } from '@angular/core';
import { AbstractControl, ControlValueAccessor, FormControl, ValidationErrors, Validator } from '@angular/forms';
import { SubscriptSizing } from '@angular/material/form-field';
import { SchedulerEventType } from '@app/shared/models/scheduler-event.models';
import { TranslateService } from '@ngx-translate/core';
import { Observable } from 'rxjs';
interface EventTypeAutocompleteModel {
    name: string;
    value: SchedulerEventType;
}
/**
 * Created by TienPVd on 10/07/2025
 * BKAV_FE_24, IOTT-3301: Component để lựa chọn scheduler event type
 */
export declare class EventTypeAutocompleteComponent implements OnInit, ControlValueAccessor, Validator {
    private translate;
    labelText: any;
    requiredText: any;
    disabled: boolean;
    required: boolean;
    subscriptSizing: SubscriptSizing;
    eventTypeInput: ElementRef;
    eventTypeControl: FormControl;
    searchText: string;
    filteredEventTypes$: Observable<Array<any>>;
    onTouched: () => void;
    private propagateChange;
    private readonly allEventTypes;
    private dirty;
    constructor(translate: TranslateService);
    ngOnInit(): void;
    onFocus(): void;
    displayEventTypeFn(type: EventTypeAutocompleteModel): string | undefined;
    textIsNotEmpty(text: string): boolean;
    clear(): void;
    validate(control: AbstractControl): ValidationErrors | null;
    writeValue(eventType: string): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
}
export {};
