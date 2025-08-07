import { DeviceService } from '@core/http/device.service';
export declare class DeviceGatewayCommandComponent {
    private deviceService;
    deviceId: string;
    constructor(deviceService: DeviceService);
    download($event: Event): void;
}
