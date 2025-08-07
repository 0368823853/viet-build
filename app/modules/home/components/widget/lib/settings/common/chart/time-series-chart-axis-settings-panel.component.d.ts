import { EventEmitter, OnInit } from '@angular/core';
import { TbPopoverComponent } from '@shared/components/popover.component';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { TimeSeriesChartAxisSettings } from '@home/components/widget/lib/chart/time-series-chart.models';
export declare class TimeSeriesChartAxisSettingsPanelComponent implements OnInit {
    private fb;
    axisType: 'xAxis' | 'yAxis';
    panelTitle: string;
    axisSettings: TimeSeriesChartAxisSettings;
    advanced: boolean;
    popover: TbPopoverComponent<TimeSeriesChartAxisSettingsPanelComponent>;
    axisSettingsApplied: EventEmitter<TimeSeriesChartAxisSettings>;
    axisSettingsFormGroup: UntypedFormGroup;
    constructor(fb: UntypedFormBuilder);
    ngOnInit(): void;
    cancel(): void;
    applyAxisSettings(): void;
}
