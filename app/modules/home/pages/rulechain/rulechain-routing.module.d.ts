import { ActivatedRouteSnapshot, CanActivate, Resolve, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { BreadCrumbLabelFunction } from '@shared/components/breadcrumb';
import { RuleChainMetaData, RuleChain } from '@shared/models/rule-chain.models';
import { RuleChainService } from '@core/http/rule-chain.service';
import { RuleChainPageComponent } from '@home/pages/rulechain/rulechain-page.component';
import { RuleNodeComponentDescriptor } from '@shared/models/rule-node.models';
import { ItemBufferService } from '@core/public-api';
import { IModulesMap } from '@modules/common/modules-map.models';
export declare class RuleChainResolver implements Resolve<RuleChain> {
    private ruleChainService;
    constructor(ruleChainService: RuleChainService);
    resolve(route: ActivatedRouteSnapshot): Observable<RuleChain>;
}
export declare class RuleChainMetaDataResolver implements Resolve<RuleChainMetaData> {
    private ruleChainService;
    constructor(ruleChainService: RuleChainService);
    resolve(route: ActivatedRouteSnapshot): Observable<RuleChainMetaData>;
}
export declare class RuleNodeComponentsResolver implements Resolve<Array<RuleNodeComponentDescriptor>> {
    private ruleChainService;
    private modulesMap;
    constructor(ruleChainService: RuleChainService, modulesMap: IModulesMap);
    resolve(route: ActivatedRouteSnapshot): Observable<Array<RuleNodeComponentDescriptor>>;
}
export declare class TooltipsterResolver implements Resolve<any> {
    constructor();
    resolve(route: ActivatedRouteSnapshot): Observable<any>;
}
export declare class RuleChainImportGuard implements CanActivate {
    private itembuffer;
    private router;
    constructor(itembuffer: ItemBufferService, router: Router);
    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree;
}
export declare const ruleChainBreadcumbLabelFunction: BreadCrumbLabelFunction<RuleChainPageComponent>;
export declare const importRuleChainBreadcumbLabelFunction: BreadCrumbLabelFunction<RuleChainPageComponent>;
export declare class RuleChainRoutingModule {
}
