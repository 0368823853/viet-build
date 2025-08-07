import { ResolveFn } from '@angular/router';
import { BreadCrumbLabelFunction } from '@shared/components/breadcrumb';
import { ScadaSymbolComponent } from '@home/pages/scada-symbol/scada-symbol.component';
import { ScadaSymbolData } from '@home/pages/scada-symbol/scada-symbol-editor.models';
export declare const scadaSymbolResolver: ResolveFn<ScadaSymbolData>;
export declare const scadaSymbolBreadcumbLabelFunction: BreadCrumbLabelFunction<ScadaSymbolComponent>;
export declare class AdminRoutingModule {
}
