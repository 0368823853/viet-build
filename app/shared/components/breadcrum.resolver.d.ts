import { ActivatedRouteSnapshot, Resolve } from '@angular/router';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { CustomerService } from "@core/http/customer.service";
import { EntityGroupsService } from "@core/http/entity-groups.service";
import { SolutionTemplateService } from "@core/http/solution-template.service";
export declare class BreadcrumResolver implements Resolve<any> {
    private store;
    private customerService;
    private entityGroupService;
    private solutionService;
    breadcrumData: any;
    constructor(store: Store<AppState>, customerService: CustomerService, entityGroupService: EntityGroupsService, solutionService: SolutionTemplateService);
    resolve(route: ActivatedRouteSnapshot): Observable<any>;
}
