import { Injector } from '@angular/core';
import { WidgetSettings, WidgetSettingsComponent } from '@shared/models/widget.models';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
export declare class ValueChartCardWidgetSettingsComponent extends WidgetSettingsComponent {
    protected store: Store<AppState>;
    private $injector;
    private fb;
    valueChartCardLayouts: import("@home/components/widget/lib/cards/value-chart-card-widget.models").ValueChartCardLayout[];
    valueChartCardLayoutTranslationMap: Map<import("@home/components/widget/lib/cards/value-chart-card-widget.models").ValueChartCardLayout, string>;
    valueChartCardLayoutImageMap: Map<import("@home/components/widget/lib/cards/value-chart-card-widget.models").ValueChartCardLayout, string>;
    valueChartCardWidgetSettingsForm: UntypedFormGroup;
    valuePreviewFn: any;
    constructor(store: Store<AppState>, $injector: Injector, fb: UntypedFormBuilder);
    protected settingsForm(): UntypedFormGroup;
    protected defaultSettings(): WidgetSettings;
    protected onSettingsSet(settings: WidgetSettings): void;
    protected validatorTriggers(): string[];
    protected updateValidators(emitEvent: boolean): void;
    private _valuePreviewFn;
}
