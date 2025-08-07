import { EventEmitter, OnInit } from '@angular/core';
import { PageComponent } from '@shared/components/page.component';
import { TbPopoverComponent } from '@shared/components/popover.component';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { WidgetAction, widgetType } from '@shared/models/widget.models';
import { WidgetActionCallbacks } from '@home/components/widget/action/manage-widget-actions.component.models';
export declare class WidgetActionSettingsPanelComponent extends PageComponent implements OnInit {
    private fb;
    protected store: Store<AppState>;
    widgetAction: WidgetAction;
    panelTitle: string;
    widgetType: widgetType;
    callbacks: WidgetActionCallbacks;
    popover: TbPopoverComponent<WidgetActionSettingsPanelComponent>;
    widgetActionApplied: EventEmitter<WidgetAction>;
    widgetActionFormGroup: UntypedFormGroup;
    constructor(fb: UntypedFormBuilder, store: Store<AppState>);
    ngOnInit(): void;
    cancel(): void;
    applyWidgetAction(): void;
}
