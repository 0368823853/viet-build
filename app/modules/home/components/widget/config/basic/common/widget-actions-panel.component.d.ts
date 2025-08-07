import { ChangeDetectorRef, OnInit } from '@angular/core';
import { ControlValueAccessor, UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { WidgetConfigComponent } from '@home/components/widget/widget-config.component';
import { WidgetActionDescriptor } from '@shared/models/widget.models';
import { MatDialog } from '@angular/material/dialog';
export declare class WidgetActionsPanelComponent implements ControlValueAccessor, OnInit {
    private fb;
    private dialog;
    private cd;
    private widgetConfigComponent;
    disabled: boolean;
    actionsFormGroup: UntypedFormGroup;
    private propagateChange;
    constructor(fb: UntypedFormBuilder, dialog: MatDialog, cd: ChangeDetectorRef, widgetConfigComponent: WidgetConfigComponent);
    ngOnInit(): void;
    writeValue(actions?: {
        [actionSourceId: string]: Array<WidgetActionDescriptor>;
    }): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    get widgetActionSourceIds(): Array<string>;
    widgetActionsByActionSourceId(actionSourceId: string): Array<WidgetActionDescriptor>;
    get hasWidgetActions(): boolean;
    manageWidgetActions(): void;
}
