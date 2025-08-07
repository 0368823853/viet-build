import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { AssetTableHeaderComponent } from "@home/pages/asset/asset-table-header.component";
import { BkavAssetsTableConfigResolver } from "@home/pages/asset/bkav-assets-table-config.resolver";
export declare class AllAssetTableHeaderComponent extends AssetTableHeaderComponent {
    protected store: Store<AppState>;
    private resolver;
    constructor(store: Store<AppState>, resolver: BkavAssetsTableConfigResolver);
    includeCustomerChange(include: boolean): void;
}
