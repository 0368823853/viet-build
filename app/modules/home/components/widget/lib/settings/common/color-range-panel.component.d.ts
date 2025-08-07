import { EventEmitter, OnInit } from '@angular/core';
import { PageComponent } from '@shared/components/page.component';
import { ColorRange } from '@shared/models/widget-settings.models';
import { TbPopoverComponent } from '@shared/components/popover.component';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { ColorRangeSettingsComponent } from '@home/components/widget/lib/settings/common/color-range-settings.component';
export declare class ColorRangePanelComponent extends PageComponent implements OnInit {
    private fb;
    protected store: Store<AppState>;
    colorRangeSettings: Array<ColorRange>;
    popover: TbPopoverComponent<ColorRangePanelComponent>;
    settingsComponents: ColorRangeSettingsComponent[];
    colorRangeApplied: EventEmitter<ColorRange[]>;
    colorRangeFormGroup: UntypedFormGroup;
    constructor(fb: UntypedFormBuilder, store: Store<AppState>);
    ngOnInit(): void;
    copyColorSettings(comp: ColorRangeSettingsComponent): void;
    cancel(): void;
    applyColorRangeSettings(): void;
}
