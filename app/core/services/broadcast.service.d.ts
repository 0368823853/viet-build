import { Subscription } from 'rxjs';
import { BroadcastListener } from '@core/services/broadcast.models';
export declare class BroadcastService {
    private broadcastSubject;
    broadcast(name: string, ...args: Array<any>): void;
    on(name: string, listener: BroadcastListener): Subscription;
}
