import { OnDestroy } from '@angular/core';
import { PageComponent } from '@shared/components/page.component';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
export declare abstract class DialogComponent<T, R = any> extends PageComponent implements OnDestroy {
    protected store: Store<AppState>;
    protected router: Router;
    protected dialogRef: MatDialogRef<T, R>;
    routerSubscription: Subscription;
    protected constructor(store: Store<AppState>, router: Router, dialogRef: MatDialogRef<T, R>);
    ngOnDestroy(): void;
}
