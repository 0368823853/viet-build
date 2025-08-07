import { EntityGroupModels } from "@shared/models/entity-group.models";
import { Observable } from "rxjs";
import { GroupDeviceTableConfigResolver } from "@home/pages/device/group-device-table-config.resolver";
export declare class GroupAssetTableConfigResolver extends GroupDeviceTableConfigResolver {
    addGroup(): Observable<EntityGroupModels>;
    protected configEntitiesFetchFunction(customerId: any): void;
    protected configTableTitle(parentEntity: any): void;
}
