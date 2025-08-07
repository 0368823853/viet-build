import { OnInit } from '@angular/core';
import { ControlValueAccessor, UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { WidgetButtonAppearance } from '@shared/components/button/widget-button.models';
export declare class WidgetButtonAppearanceComponent implements OnInit, ControlValueAccessor {
    private fb;
    disabled: boolean;
    borderRadius: string;
    autoScale: boolean;
    withAutoScale: boolean;
    withBorderRadius: boolean;
    widgetButtonTypes: import("@shared/components/button/widget-button.models").WidgetButtonType[];
    widgetButtonTypeTranslationMap: Map<import("@shared/components/button/widget-button.models").WidgetButtonType, string>;
    widgetButtonTypeImageMap: Map<import("@shared/components/button/widget-button.models").WidgetButtonType, string>;
    widgetButtonStates: import("@shared/components/button/widget-button.models").WidgetButtonState[];
    widgetButtonStateTranslationMap: Map<import("@shared/components/button/widget-button.models").WidgetButtonState, string>;
    modelValue: WidgetButtonAppearance;
    appearanceFormGroup: UntypedFormGroup;
    private propagateChange;
    constructor(fb: UntypedFormBuilder);
    ngOnInit(): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    writeValue(value: WidgetButtonAppearance): void;
    private updateModel;
    private updateValidators;
}
