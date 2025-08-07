import { OnDestroy, OnInit } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { PowerMode } from '@home/components/profile/device/lwm2m/lwm2m-profile-config.models';
export declare class PowerModeSettingComponent implements OnInit, OnDestroy {
    powerMods: PowerMode[];
    powerModeTranslationMap: Map<PowerMode, string>;
    private destroy$;
    parentForm: UntypedFormGroup;
    isDeviceSetting: boolean;
    ngOnInit(): void;
    ngOnDestroy(): void;
    private disablePSKMode;
    private disableEdrxMode;
}
