import { RequestConfig } from './http-utils';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { PageLink } from '@shared/models/page/page-link';
import { PageData } from '@shared/models/page/page-data';
import { ClaimRequest, ClaimResult, Device, DeviceCredentials, DeviceInfo, DeviceInfoQuery, DeviceSearchQuery, PublishTelemetryCommand } from '@shared/models/device.models';
import { EntitySubtype } from '@shared/models/entity-type.models';
import { BulkImportRequest, BulkImportResult } from '@shared/import-export/import-export.models';
import { PersistentRpc, RpcStatus } from '@shared/models/rpc.models';
import { ResourcesService } from '@core/services/resources.service';
export declare class DeviceService {
    private http;
    private resourcesService;
    constructor(http: HttpClient, resourcesService: ResourcesService);
    getDeviceInfosByQuery(deviceInfoQuery: DeviceInfoQuery, config?: RequestConfig): Observable<PageData<DeviceInfo>>;
    getTenantDeviceInfos(pageLink: PageLink, type?: string, config?: RequestConfig): Observable<PageData<DeviceInfo>>;
    getTenantDeviceInfosByDeviceProfileId(pageLink: PageLink, deviceProfileId?: string, config?: RequestConfig): Observable<PageData<DeviceInfo>>;
    getCustomerDeviceInfos(customerId: string, pageLink: PageLink, type?: string, config?: RequestConfig): Observable<PageData<DeviceInfo>>;
    getCustomerDeviceInfosByDeviceProfileId(customerId: string, pageLink: PageLink, deviceProfileId?: string, config?: RequestConfig): Observable<PageData<DeviceInfo>>;
    getDevice(deviceId: string, config?: RequestConfig): Observable<Device>;
    getDevices(deviceIds: Array<string>, config?: RequestConfig): Observable<Array<Device>>;
    getDeviceInfo(deviceId: string, config?: RequestConfig): Observable<DeviceInfo>;
    saveDevice(device: Device, config?: RequestConfig, entityGroupIds?: string): Observable<Device>;
    saveDeviceWithCredentials(device: Device, credentials: DeviceCredentials, entityGroupIds?: string, config?: RequestConfig): Observable<Device>;
    deleteDevice(deviceId: string, config?: RequestConfig): Observable<Object>;
    getDeviceTypes(config?: RequestConfig): Observable<Array<EntitySubtype>>;
    getDeviceCredentials(deviceId: string, sync?: boolean, config?: RequestConfig): Observable<DeviceCredentials>;
    saveDeviceCredentials(deviceCredentials: DeviceCredentials, config?: RequestConfig): Observable<DeviceCredentials>;
    makeDevicePublic(deviceId: string, config?: RequestConfig): Observable<Device>;
    assignDeviceToCustomer(customerId: string, deviceId: string, config?: RequestConfig): Observable<Device>;
    unassignDeviceFromCustomer(deviceId: string, config?: RequestConfig): Observable<Object>;
    sendOneWayRpcCommand(deviceId: string, requestBody: any, config?: RequestConfig): Observable<any>;
    sendTwoWayRpcCommand(deviceId: string, requestBody: any, config?: RequestConfig): Observable<any>;
    getPersistedRpc(rpcId: string, fullResponse?: boolean, config?: RequestConfig): Observable<PersistentRpc>;
    deletePersistedRpc(rpcId: string, config?: RequestConfig): Observable<PersistentRpc>;
    getPersistedRpcRequests(deviceId: string, pageLink: PageLink, rpcStatus?: RpcStatus, config?: RequestConfig): Observable<PageData<PersistentRpc>>;
    findByQuery(query: DeviceSearchQuery, config?: RequestConfig): Observable<Array<Device>>;
    findByName(deviceName: string, config?: RequestConfig): Observable<Device>;
    claimDevice(deviceName: string, claimRequest: ClaimRequest, config?: RequestConfig): Observable<ClaimResult>;
    unclaimDevice(deviceName: string, config?: RequestConfig): Observable<Object>;
    assignDeviceToEdge(edgeId: string, deviceId: string, config?: RequestConfig): Observable<Device>;
    unassignDeviceFromEdge(edgeId: string, deviceId: string, config?: RequestConfig): Observable<Object>;
    getEdgeDevices(edgeId: string, pageLink: PageLink, type?: string, config?: RequestConfig): Observable<PageData<DeviceInfo>>;
    bulkImportDevices(entitiesData: BulkImportRequest, config?: RequestConfig): Observable<BulkImportResult>;
    getDevicePublishTelemetryCommands(deviceId: string, config?: RequestConfig): Observable<PublishTelemetryCommand>;
    downloadGatewayDockerComposeFile(deviceId: string): Observable<any>;
    /**
     * Bkav HienDTk: them
     * @param pageLink
     * @param id
     */
    getDeviceInGroup(pageLink: PageLink, id: string): Observable<PageData<DeviceInfo>>;
    /**
     * Bkav HienDTk: get all device - IOTT-291
     * @param pageLink
     * @param includeCustomers
     */
    getAllDevice(pageLink: PageLink, includeCustomers: boolean, deviceInfoQuery: DeviceInfoQuery): Observable<PageData<DeviceInfo>>;
    /**
     * Bkav HienDTk: them api get device in group de goi tren ui
     * @param groupId
     * @param pageSize
     * @param page
     * @param textSearch
     * @param config
     */
    getDeviceInGroupUi(groupId: string, pageSize: number, page: number, textSearch?: string, config?: RequestConfig): Observable<PageData<DeviceInfo>>;
    /**
     * Bkav HienDTk: them ham save deviceInfo -IOTT-1735
     * @param device
     * @param config
     * @param entityGroupIds
     */
    saveDeviceInfo(device: Device, config?: RequestConfig, entityGroupIds?: string): Observable<DeviceInfo>;
    saveDeviceWithData(device: any, config?: RequestConfig): Observable<Device>;
}
