import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { DevicesTableConfigResolver } from "@home/pages/device/devices-table-config.resolver";
import { DeviceTableHeaderComponent } from "@home/pages/device/device-table-header.component";
export declare class AllDeviceTableHeaderComponent extends DeviceTableHeaderComponent {
    protected store: Store<AppState>;
    private resolver;
    constructor(store: Store<AppState>, resolver: DevicesTableConfigResolver);
    includeCustomerChange(include: boolean): void;
}
