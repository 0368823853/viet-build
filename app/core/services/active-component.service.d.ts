import { Observable } from 'rxjs';
export declare class ActiveComponentService {
    private activeComponent;
    private activeComponentChangedSubject;
    getCurrentActiveComponent(): any;
    setCurrentActiveComponent(component: any): void;
    onActiveComponentChanged(): Observable<any>;
}
