import { OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { PageComponent } from '@shared/components/page.component';
import { IAliasController, IStateController } from '@core/api/widget-api.models';
import { Widget, WidgetConfig } from '@shared/models/widget.models';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { Timewindow } from '@shared/models/time/time.models';
export declare class WidgetPreviewComponent extends PageComponent implements OnInit, OnChanges {
    protected store: Store<AppState>;
    aliasController: IAliasController;
    stateController: IStateController;
    dashboardTimewindow: Timewindow;
    widget: Widget;
    widgetConfig: WidgetConfig;
    previewWidth: string;
    previewHeight: string;
    widgets: Widget[];
    constructor(store: Store<AppState>);
    ngOnInit(): void;
    ngOnChanges(changes: SimpleChanges): void;
    private loadPreviewWidget;
}
