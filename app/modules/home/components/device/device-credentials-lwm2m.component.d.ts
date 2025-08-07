import { OnDestroy } from '@angular/core';
import { ControlValueAccessor, UntypedFormBuilder, UntypedFormGroup, ValidationErrors, Validator } from '@angular/forms';
import { Lwm2mSecurityType } from '@shared/models/lwm2m-security-config.models';
export declare class DeviceCredentialsLwm2mComponent implements ControlValueAccessor, Validator, OnDestroy {
    private fb;
    lwm2mConfigFormGroup: UntypedFormGroup;
    securityConfigLwM2MType: typeof Lwm2mSecurityType;
    securityConfigLwM2MTypes: string[];
    credentialTypeLwM2MNamesMap: Map<Lwm2mSecurityType, string>;
    clientKeyTooltipNamesMap: Map<Lwm2mSecurityType, string>;
    private destroy$;
    private propagateChange;
    constructor(fb: UntypedFormBuilder);
    writeValue(obj: string): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    validate(): ValidationErrors | null;
    ngOnDestroy(): void;
    private initClientSecurityConfig;
    private securityConfigClientModeChanged;
    private securityConfigClientUpdateValidators;
    private setValidatorsNoSecX509;
    private setValidatorsPskRpk;
    private initLwm2mConfigForm;
}
