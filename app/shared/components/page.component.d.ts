import { OnDestroy } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { Observable, Subscription } from 'rxjs';
import { AbstractControl } from '@angular/forms';
export declare abstract class PageComponent implements OnDestroy {
    protected store: Store<AppState>;
    isLoading$: Observable<boolean>;
    loadingSubscription: Subscription;
    disabledOnLoadFormControls: Array<AbstractControl>;
    breadcrumData: any;
    hideRouteTabsComponent: any;
    protected constructor(store: Store<AppState>);
    protected registerDisableOnLoadFormControl(control: AbstractControl): void;
    ngOnDestroy(): void;
}
