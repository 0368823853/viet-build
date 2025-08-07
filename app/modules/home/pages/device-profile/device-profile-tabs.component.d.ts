import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { EntityTabsComponent } from '../../components/entity/entity-tabs.component';
import { DeviceProfile, DeviceTransportType } from '@shared/models/device.models';
export declare class DeviceProfileTabsComponent extends EntityTabsComponent<DeviceProfile> {
    protected store: Store<AppState>;
    deviceTransportTypes: DeviceTransportType[];
    deviceTransportTypeTranslations: Map<import("@shared/models/device.models").TransportType, string>;
    deviceTransportTypeHints: Map<import("@shared/models/device.models").TransportType, string>;
    isTransportTypeChanged: boolean;
    constructor(store: Store<AppState>);
    ngOnInit(): void;
}
