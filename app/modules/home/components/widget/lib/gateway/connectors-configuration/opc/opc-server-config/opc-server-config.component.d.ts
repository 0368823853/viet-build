import { AfterViewInit, OnDestroy } from '@angular/core';
import { ControlValueAccessor, FormBuilder, UntypedFormGroup, ValidationErrors, Validator } from '@angular/forms';
import { SecurityPolicy, ServerConfig } from '@home/components/widget/lib/gateway/gateway-widget.models';
export declare class OpcServerConfigComponent implements ControlValueAccessor, Validator, AfterViewInit, OnDestroy {
    private fb;
    hideNewFields: boolean;
    securityPolicyTypes: {
        value: SecurityPolicy;
        name: string;
    }[];
    serverConfigFormGroup: UntypedFormGroup;
    onChange: (value: string) => void;
    onTouched: () => void;
    private destroy$;
    constructor(fb: FormBuilder);
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    registerOnChange(fn: (value: string) => void): void;
    registerOnTouched(fn: () => void): void;
    validate(): ValidationErrors | null;
    writeValue(serverConfig: ServerConfig): void;
}
