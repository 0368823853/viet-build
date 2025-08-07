import { EventEmitter, OnInit } from '@angular/core';
import { LegendConfig, LegendData, LegendKey } from '@shared/models/widget.models';
export declare class LegendComponent implements OnInit {
    legendConfig: LegendConfig;
    legendData: LegendData;
    legendKeyHiddenChange: EventEmitter<number>;
    displayHeader: boolean;
    isHorizontal: boolean;
    isRowDirection: boolean;
    ngOnInit(): void;
    toggleHideData(index: number): void;
    legendKeys(): LegendKey[];
}
