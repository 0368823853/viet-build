import { ChangeDetectorRef, ElementRef, NgZone, ViewContainerRef } from '@angular/core';
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { Overlay } from "@angular/cdk/overlay";
import { UtilsService } from "@core/services/utils.service";
import { DatePipe } from "@angular/common";
import { TranslateService } from "@ngx-translate/core";
import { DomSanitizer } from "@angular/platform-browser";
import { EntitiesTableWidgetComponent } from "@home/components/widget/lib/entity/entities-table-widget.component";
import { FormBuilder } from "@angular/forms";
export declare class EntitiesDeckWidgetComponent extends EntitiesTableWidgetComponent {
    protected store: Store<AppState>;
    protected elementRef: ElementRef;
    protected ngZone: NgZone;
    protected overlay: Overlay;
    protected viewContainerRef: ViewContainerRef;
    protected utils: UtilsService;
    protected datePipe: DatePipe;
    protected translate: TranslateService;
    protected domSanitizer: DomSanitizer;
    protected cd: ChangeDetectorRef;
    protected fb: FormBuilder;
    constructor(store: Store<AppState>, elementRef: ElementRef, ngZone: NgZone, overlay: Overlay, viewContainerRef: ViewContainerRef, utils: UtilsService, datePipe: DatePipe, translate: TranslateService, domSanitizer: DomSanitizer, cd: ChangeDetectorRef, fb: FormBuilder);
}
