import { HttpClient } from '@angular/common/http';
import { SelfRegisterModels } from '@app/shared/models/self-register.model';
import { Observable } from 'rxjs';
import { RequestConfig } from './http-utils';
/**
 * Created By Bkav TienPVd on 25/4/2025
 * BKAV_FE_17, IOTT-2764: [Self Register] Code giao diện
 */
export declare class SelfRegisterService {
    private http;
    constructor(http: HttpClient);
    getSelfRegisterParams(config?: RequestConfig): Observable<SelfRegisterModels>;
    saveSelfRegisterParams(selfRegister: SelfRegisterModels, config?: RequestConfig): Observable<SelfRegisterModels>;
    deleteSelfRegisterParams(config?: RequestConfig): Observable<Object>;
}
