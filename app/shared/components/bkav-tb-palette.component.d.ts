import { ChangeDetectorRef, EventEmitter } from '@angular/core';
import { ColorEntry } from "../../../theme/material-color";
import { TranslateService } from "@ngx-translate/core";
import { ControlValueAccessor } from "@angular/forms";
/**
 * BKAV KienNTm: IOTB-8753: [White-label] Bổ sung giao diện custom primary/accent palette
 */
export declare class BkavTbPaletteComponent implements ControlValueAccessor {
    private translate;
    private cdr;
    paletteColors: any[];
    type: string | null;
    paletteTitle: string;
    selectedColorChange: EventEmitter<ColorEntry>;
    constructor(translate: TranslateService, cdr: ChangeDetectorRef);
    onColorChange(color: string): void;
    getContrast(hexColor: string): string;
    onChange: (value: string | null) => void;
    onTouched: () => void;
    writeValue(value: string | null): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState?(isDisabled: boolean): void;
}
