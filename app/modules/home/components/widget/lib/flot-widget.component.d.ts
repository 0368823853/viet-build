import { ElementRef, OnInit } from '@angular/core';
import { WidgetContext } from '@home/models/widget-component.models';
import { ChartType, TbFlotSettings } from '@home/components/widget/lib/flot-widget.models';
import { LegendConfig, LegendData } from '@shared/models/widget.models';
export declare class FlotWidgetComponent implements OnInit {
    flotElement: ElementRef;
    ctx: WidgetContext;
    chartType: ChartType;
    displayLegend: boolean;
    legendConfig: LegendConfig;
    legendData: LegendData;
    isLegendFirst: boolean;
    legendContainerLayoutType: string;
    legendStyle: {
        [klass: string]: any;
    };
    settings: TbFlotSettings;
    private flot;
    constructor();
    ngOnInit(): void;
    private configureLegend;
    onLegendKeyHiddenChange(index: number): void;
    onDataUpdated(): void;
    onLatestDataUpdated(): void;
    onResize(): void;
    onEditModeChanged(): void;
    onDestroy(): void;
}
