import { ChangeDetectorRef, ElementRef, NgZone, ViewContainerRef } from '@angular/core';
import { AttributeTableComponent } from "@home/components/attribute/attribute-table.component";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { AttributeService } from "@core/http/attribute.service";
import { TelemetryWebsocketService } from "@core/ws/telemetry-websocket.service";
import { TranslateService } from "@ngx-translate/core";
import { MatDialog } from "@angular/material/dialog";
import { Overlay } from "@angular/cdk/overlay";
import { DialogService } from "@core/services/dialog.service";
import { EntityService } from "@core/http/entity.service";
import { UtilsService } from "@core/services/utils.service";
import { DashboardUtilsService } from "@core/services/dashboard-utils.service";
import { WidgetService } from "@core/http/widget.service";
import { FormBuilder } from '@angular/forms';
/**
 * Create by HoanNTh 13/03/2024
 * Bảng addtribute của object trong solution(device profile)
 */
export declare class SolutionAttributeTableComponent extends AttributeTableComponent {
    protected store: Store<AppState>;
    protected attributeService: AttributeService;
    protected telemetryWsService: TelemetryWebsocketService;
    translate: TranslateService;
    dialog: MatDialog;
    protected overlay: Overlay;
    protected viewContainerRef: ViewContainerRef;
    protected dialogService: DialogService;
    protected entityService: EntityService;
    protected utils: UtilsService;
    protected dashboardUtils: DashboardUtilsService;
    protected widgetService: WidgetService;
    protected zone: NgZone;
    protected cd: ChangeDetectorRef;
    protected elementRef: ElementRef;
    protected fb: FormBuilder;
    showAttributeScopeLabel: boolean;
    displayedColumns: string[];
    constructor(store: Store<AppState>, attributeService: AttributeService, telemetryWsService: TelemetryWebsocketService, translate: TranslateService, dialog: MatDialog, overlay: Overlay, viewContainerRef: ViewContainerRef, dialogService: DialogService, entityService: EntityService, utils: UtilsService, dashboardUtils: DashboardUtilsService, widgetService: WidgetService, zone: NgZone, cd: ChangeDetectorRef, elementRef: ElementRef, fb: FormBuilder);
}
