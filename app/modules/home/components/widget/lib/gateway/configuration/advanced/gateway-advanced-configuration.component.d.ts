import { OnDestroy } from '@angular/core';
import { ControlValueAccessor, FormBuilder, FormControl, ValidationErrors, Validators } from '@angular/forms';
import { GatewayConfigValue } from '@home/components/widget/lib/gateway/configuration/models/gateway-configuration.models';
export declare class GatewayAdvancedConfigurationComponent implements OnDestroy, ControlValueAccessor, Validators {
    private fb;
    advancedFormControl: FormControl;
    private onChange;
    private onTouched;
    private destroy$;
    constructor(fb: FormBuilder);
    ngOnDestroy(): void;
    registerOnChange(fn: (value: unknown) => void): void;
    registerOnTouched(fn: () => void): void;
    writeValue(advancedConfig: GatewayConfigValue): void;
    validate(): ValidationErrors | null;
}
