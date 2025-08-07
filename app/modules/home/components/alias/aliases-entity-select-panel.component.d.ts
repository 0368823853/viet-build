import { InjectionToken } from '@angular/core';
import { AliasInfo, IAliasController } from '@core/api/widget-api.models';
import { EntityInfo } from '@shared/models/entity.models';
export declare const ALIASES_ENTITY_SELECT_PANEL_DATA: InjectionToken<any>;
export interface AliasesEntitySelectPanelData {
    aliasController: IAliasController;
    entityAliasesInfo: {
        [aliasId: string]: AliasInfo;
    };
}
export declare class AliasesEntitySelectPanelComponent {
    data: AliasesEntitySelectPanelData;
    entityAliasesInfo: {
        [aliasId: string]: AliasInfo;
    };
    constructor(data: AliasesEntitySelectPanelData);
    currentAliasEntityChanged(aliasId: string, selected: EntityInfo | null): void;
}
