import { ConvertersModels } from '@app/shared/models/converters.models';
import { EntityTabsComponent } from '../../components/entity/entity-tabs.component';
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
export declare class ConverterTabsComponent extends EntityTabsComponent<ConvertersModels> {
    protected store: Store<AppState>;
    constructor(store: Store<AppState>);
}
