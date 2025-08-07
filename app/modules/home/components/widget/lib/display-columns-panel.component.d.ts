import { InjectionToken } from '@angular/core';
import { DisplayColumn } from '@home/components/widget/lib/table-widget.models';
export declare const DISPLAY_COLUMNS_PANEL_DATA: InjectionToken<any>;
export interface DisplayColumnsPanelData {
    columns: DisplayColumn[];
    columnsUpdated: (columns: DisplayColumn[]) => void;
}
export declare class DisplayColumnsPanelComponent {
    data: DisplayColumnsPanelData;
    columns: DisplayColumn[];
    constructor(data: DisplayColumnsPanelData);
    update(): void;
}
