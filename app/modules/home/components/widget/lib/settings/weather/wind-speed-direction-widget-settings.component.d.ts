import { Injector } from '@angular/core';
import { WidgetSettings, WidgetSettingsComponent } from '@shared/models/widget.models';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { WindSpeedDirectionLayout } from '@home/components/widget/lib/weather/wind-speed-direction-widget.models';
export declare class WindSpeedDirectionWidgetSettingsComponent extends WidgetSettingsComponent {
    protected store: Store<AppState>;
    private $injector;
    private fb;
    get hasCenterValue(): boolean;
    get majorTicksFontEnabled(): boolean;
    get minorTicksFontEnabled(): boolean;
    windSpeedDirectionLayouts: WindSpeedDirectionLayout[];
    windSpeedDirectionLayoutTranslationMap: Map<WindSpeedDirectionLayout, string>;
    windSpeedDirectionLayoutImageMap: Map<WindSpeedDirectionLayout, string>;
    windSpeedDirectionWidgetSettingsForm: UntypedFormGroup;
    centerValuePreviewFn: any;
    constructor(store: Store<AppState>, $injector: Injector, fb: UntypedFormBuilder);
    protected settingsForm(): UntypedFormGroup;
    protected defaultSettings(): WidgetSettings;
    protected onSettingsSet(settings: WidgetSettings): void;
    protected validatorTriggers(): string[];
    protected updateValidators(emitEvent: boolean): void;
    private _centerValuePreviewFn;
}
