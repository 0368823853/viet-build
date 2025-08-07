import { MatDialog } from '@angular/material/dialog';
import { ActiveComponentService } from '@core/services/active-component.service';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
export declare class SendNotificationButtonComponent {
    private dialog;
    private store;
    private activeComponentService;
    authUser: import("../../../../shared/public-api").AuthUser;
    constructor(dialog: MatDialog, store: Store<AppState>, activeComponentService: ActiveComponentService);
    sendNotification($event: Event): void;
    show(): boolean;
}
