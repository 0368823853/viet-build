import { HideNotification, NotificationMessage } from '@app/core/notification/notification.models';
import { Observable } from 'rxjs';
export declare class ToastNotificationService {
    private notificationSubject;
    private hideNotificationSubject;
    constructor();
    dispatchNotification(notification: NotificationMessage): void;
    hideNotification(hideNotification: HideNotification): void;
    getNotification(): Observable<NotificationMessage>;
    getHideNotification(): Observable<HideNotification>;
}
