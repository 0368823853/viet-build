import { PageComponent } from '@shared/components/page.component';
import { EventEmitter, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { UntypedFormControl } from '@angular/forms';
import { TbPopoverComponent } from '@shared/components/popover.component';
export declare class ColorPickerPanelComponent extends PageComponent implements OnInit {
    protected store: Store<AppState>;
    color: string;
    colorClearButton: boolean;
    colorCancelButton: boolean;
    popover: TbPopoverComponent<ColorPickerPanelComponent>;
    colorSelected: EventEmitter<string>;
    colorCancelDialog: EventEmitter<any>;
    colorPickerControl: UntypedFormControl;
    constructor(store: Store<AppState>);
    ngOnInit(): void;
    selectColor(): void;
    clearColor(): void;
    cancelColor(): void;
}
