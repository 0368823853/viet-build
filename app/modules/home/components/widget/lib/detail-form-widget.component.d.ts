import { ElementRef, NgZone, OnInit, ViewContainerRef } from '@angular/core';
import { MultipleInputWidgetSource } from '@home/components/widget/lib/multiple-input-widget.component';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { Overlay } from '@angular/cdk/overlay';
import { UtilsService } from '@core/services/utils.service';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { AttributeService } from '@core/http/attribute.service';
import { TranslateService } from '@ngx-translate/core';
import { DomSanitizer } from '@angular/platform-browser';
import { MatDialog } from '@angular/material/dialog';
import { WidgetContext } from '@home/models/widget-component.models';
import { DeviceService } from '@core/http/device.service';
import { EntityService } from "@core/http/entity.service";
import { AliasFilterType } from "@shared/models/alias.models";
import { Observable } from "rxjs";
import { BreakpointObserver } from "@angular/cdk/layout";
import { PageComponent } from "@shared/components/page.component";
import { ItemInputDetailFormWidgetComponent } from '@home/components/widget/lib/item-input-detail-form-widget.component';
import { ItemsInputDetailFormComponent } from '@home/components/widget/lib/items-input-detail-form.component';
import { MatStepper } from "@angular/material/stepper";
import { StepperOrientation, StepperSelectionEvent } from "@angular/cdk/stepper";
/**
 * Bkav HoanNTH: BKAV_FE_6: [Quản lý Object] Thêm widget detail
 */
export declare class DetailFormWidgetComponent extends PageComponent implements OnInit {
    protected store: Store<AppState>;
    protected elementRef: ElementRef;
    protected ngZone: NgZone;
    protected overlay: Overlay;
    protected viewContainerRef: ViewContainerRef;
    protected utils: UtilsService;
    protected fb: UntypedFormBuilder;
    protected attributeService: AttributeService;
    protected translate: TranslateService;
    protected sanitizer: DomSanitizer;
    protected dialog: MatDialog;
    protected deviceService: DeviceService;
    protected entityService: EntityService;
    private breakpointObserver;
    ctx: WidgetContext;
    protected readonly AliasFilterType: typeof AliasFilterType;
    stepperForm: MatStepper;
    itemInputDetailFrom: ItemInputDetailFormWidgetComponent;
    addInputDetailFrom: ItemsInputDetailFormComponent;
    inputDetailFrom: ItemInputDetailFormWidgetComponent;
    stepperOrientation: Observable<StepperOrientation>;
    stepperLabelPosition: Observable<'bottom' | 'end'>;
    selectedIndex: number;
    showNext: boolean;
    itemsInputDetailForm: UntypedFormGroup;
    toastTargetId: string;
    constructor(store: Store<AppState>, elementRef: ElementRef, ngZone: NgZone, overlay: Overlay, viewContainerRef: ViewContainerRef, utils: UtilsService, fb: UntypedFormBuilder, attributeService: AttributeService, translate: TranslateService, sanitizer: DomSanitizer, dialog: MatDialog, deviceService: DeviceService, entityService: EntityService, //Bkav HoanNTh; IOTT-1798: them
    breakpointObserver: BreakpointObserver);
    protected save(dataToSave?: MultipleInputWidgetSource): void;
    previousStep(): void;
    nextStep(): void;
    changeStep($event: StepperSelectionEvent): void;
    ngOnInit(): void;
    onDataUpdated(): void;
    protected closeDialog(): void;
    validate(): boolean;
    isDisable(): boolean;
}
