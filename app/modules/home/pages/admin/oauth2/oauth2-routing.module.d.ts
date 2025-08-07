import { Resolve, Routes } from '@angular/router';
import { OAuth2Service } from '@core/http/oauth2.service';
import { Observable } from 'rxjs';
export declare class OAuth2LoginProcessingUrlResolver implements Resolve<string> {
    private oauth2Service;
    constructor(oauth2Service: OAuth2Service);
    resolve(): Observable<string>;
}
export declare const oAuth2Routes: Routes;
export declare class Oauth2RoutingModule {
}
