import { Routes } from '@angular/router';
import { BreadCrumbLabelFunction } from '@shared/components/breadcrumb';
import { WidgetEditorComponent } from '@home/pages/widget/widget-editor.component';
import { WidgetInfo } from '@home/models/widget-component.models';
import { WidgetTypeDetails } from '@app/shared/models/widget.models';
export interface WidgetEditorData {
    widgetTypeDetails: WidgetTypeDetails;
    widget: WidgetInfo;
}
export declare const widgetsBundleWidgetsBreadcumbLabelFunction: BreadCrumbLabelFunction<any>;
export declare const widgetEditorBreadcumbLabelFunction: BreadCrumbLabelFunction<WidgetEditorComponent>;
export declare const widgetsLibraryRoutes: Routes;
export declare class WidgetLibraryRoutingModule {
}
