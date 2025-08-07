import { EventEmitter, OnInit } from '@angular/core';
import { TbPopoverComponent } from '@shared/components/popover.component';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { ScadaSymbolProperty, ScadaSymbolPropertyType } from '@home/components/widget/lib/scada/scada-symbol.models';
import { ValueType } from '@shared/models/constants';
export declare class ScadaSymbolPropertyPanelComponent implements OnInit {
    private fb;
    ValueType: typeof ValueType;
    ScadaSymbolPropertyType: typeof ScadaSymbolPropertyType;
    scadaSymbolPropertyTypes: ScadaSymbolPropertyType[];
    scadaSymbolPropertyTypeTranslations: Map<ScadaSymbolPropertyType, string>;
    scadaSymbolPropertyRowClasses: string[];
    scadaSymbolPropertyFieldClasses: string[];
    isAdd: boolean;
    property: ScadaSymbolProperty;
    booleanPropertyIds: string[];
    disabled: boolean;
    popover: TbPopoverComponent<ScadaSymbolPropertyPanelComponent>;
    propertySettingsApplied: EventEmitter<ScadaSymbolProperty>;
    panelTitle: string;
    propertyFormGroup: UntypedFormGroup;
    private propertyType;
    constructor(fb: UntypedFormBuilder);
    ngOnInit(): void;
    cancel(): void;
    applyPropertySettings(): void;
    private updateValidators;
}
