import { ElementRef, NgZone, ViewContainerRef } from '@angular/core';
import { MultipleInputWidgetComponent, MultipleInputWidgetDataKey, MultipleInputWidgetSource } from '@home/components/widget/lib/multiple-input-widget.component';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { Overlay } from '@angular/cdk/overlay';
import { UtilsService } from '@core/services/utils.service';
import { UntypedFormBuilder, ValidatorFn } from '@angular/forms';
import { AttributeService } from '@core/http/attribute.service';
import { TranslateService } from '@ngx-translate/core';
import { DomSanitizer } from '@angular/platform-browser';
import { MatDialog } from '@angular/material/dialog';
import { WidgetContext } from '@home/models/widget-component.models';
import { DeviceService } from '@core/http/device.service';
import { EntityService } from '@core/http/entity.service';
import { AliasFilterType } from '@shared/models/alias.models';
import { BreakpointObserver } from '@angular/cdk/layout';
import { Datasource, DatasourceData } from '@shared/models/widget.models';
/**
 * Bkav HoanNTH: BKAV_FE_6: IOTT-1917: Form cho mỗi datasource, extend MultipleInputWidgetComponent
 */
export declare class ItemInputDetailFormWidgetComponent extends MultipleInputWidgetComponent {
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
    datasource: Datasource;
    isRelationEntity: boolean;
    relationEntity: any;
    constructor(store: Store<AppState>, elementRef: ElementRef, ngZone: NgZone, overlay: Overlay, viewContainerRef: ViewContainerRef, utils: UtilsService, fb: UntypedFormBuilder, attributeService: AttributeService, translate: TranslateService, sanitizer: DomSanitizer, dialog: MatDialog, deviceService: DeviceService, entityService: EntityService, //Bkav HoanNTh; IOTT-1798: them
    breakpointObserver: BreakpointObserver);
    protected save(dataToSave?: MultipleInputWidgetSource): void;
    protected initDefaultValues(): void;
    protected initializeConfig(): void;
    protected updateDatasources(): void;
    updateWidgetData(data: Array<DatasourceData>): void;
    entityRelation(entity: any): void;
    getEntityRelation(): any;
    private saveEntity;
    isShow(datakey: MultipleInputWidgetDataKey): boolean;
    protected setKeyValue(value: any, key: MultipleInputWidgetDataKey, source: MultipleInputWidgetSource): any;
    conditionalValidator(isShow: boolean, validator: ValidatorFn): ValidatorFn;
    protected buildForm(): void;
    runCustomValidate(key: MultipleInputWidgetDataKey): ValidatorFn;
    getCustomValidate(key: MultipleInputWidgetDataKey, value: any): any;
}
