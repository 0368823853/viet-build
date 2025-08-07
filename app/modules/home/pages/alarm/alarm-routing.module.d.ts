import { Resolve } from '@angular/router';
import { Observable } from 'rxjs';
import { OAuth2Service } from '@core/http/oauth2.service';
export declare class OAuth2LoginProcessingUrlResolver implements Resolve<string> {
    private oauth2Service;
    constructor(oauth2Service: OAuth2Service);
    resolve(): Observable<string>;
}
export declare class AlarmRoutingModule {
}
