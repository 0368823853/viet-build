import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { BasicWidgetConfigComponent } from '@home/components/widget/config/widget-config.component.models';
import { WidgetConfigComponentData } from '@home/models/widget-component.models';
import { TargetDevice } from '@shared/models/widget.models';
import { WidgetConfigComponent } from '@home/components/widget/widget-config.component';
import { ValueType } from '@shared/models/constants';
export declare class StatusWidgetBasicConfigComponent extends BasicWidgetConfigComponent {
    protected store: Store<AppState>;
    protected widgetConfigComponent: WidgetConfigComponent;
    private fb;
    get targetDevice(): TargetDevice;
    statusWidgetLayouts: import("@home/components/widget/lib/indicator/status-widget.models").StatusWidgetLayout[];
    statusWidgetLayoutTranslationMap: Map<import("@home/components/widget/lib/indicator/status-widget.models").StatusWidgetLayout, string>;
    statusWidgetLayoutImageMap: Map<import("@home/components/widget/lib/indicator/status-widget.models").StatusWidgetLayout, string>;
    valueType: typeof ValueType;
    statusWidgetConfigForm: UntypedFormGroup;
    cardStyleMode: string;
    constructor(store: Store<AppState>, widgetConfigComponent: WidgetConfigComponent, fb: UntypedFormBuilder);
    protected configForm(): UntypedFormGroup;
    protected onConfigSet(configData: WidgetConfigComponentData): void;
    protected prepareOutputConfig(config: any): WidgetConfigComponentData;
    private getCardButtons;
    private setCardButtons;
}
