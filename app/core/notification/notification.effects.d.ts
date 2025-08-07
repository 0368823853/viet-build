import { Actions } from '@ngrx/effects';
import { NotificationActions } from '@app/core/notification/notification.actions';
import { ToastNotificationService } from '@core/services/toast-notification.service';
export declare class NotificationEffects {
    private actions$;
    private notificationService;
    constructor(actions$: Actions<NotificationActions>, notificationService: ToastNotificationService);
    dispatchNotification: import("rxjs").Observable<void> & import("@ngrx/effects").CreateEffectMetadata;
    hideNotification: import("rxjs").Observable<void> & import("@ngrx/effects").CreateEffectMetadata;
}
