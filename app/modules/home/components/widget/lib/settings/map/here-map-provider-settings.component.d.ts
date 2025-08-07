import { OnInit } from '@angular/core';
import { ControlValueAccessor, FormBuilder, FormControl, FormGroup, Validator } from '@angular/forms';
import { PageComponent } from '@shared/components/page.component';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { TranslateService } from '@ngx-translate/core';
import { HereMapProvider, HereMapProviderSettings } from '@home/components/widget/lib/maps/map-models';
export declare class HereMapProviderSettingsComponent extends PageComponent implements OnInit, ControlValueAccessor, Validator {
    protected store: Store<AppState>;
    private translate;
    private fb;
    disabled: boolean;
    private modelValue;
    private propagateChange;
    providerSettingsFormGroup: FormGroup;
    hereMapProviders: HereMapProvider[];
    hereMapProviderTranslations: Map<HereMapProvider, string>;
    constructor(store: Store<AppState>, translate: TranslateService, fb: FormBuilder);
    ngOnInit(): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    writeValue(value: HereMapProviderSettings): void;
    validate(c: FormControl): {
        hereMapProviderSettings: {
            valid: boolean;
        };
    };
    private updateModel;
}
