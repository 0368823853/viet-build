import { Type, ɵComponentDef } from '@angular/core';
import { Observable } from 'rxjs';
export declare class DynamicComponentFactoryService {
    constructor();
    createDynamicComponent<T>(componentType: Type<T>, template: string, modules?: Type<any>[], preserveWhitespaces?: boolean, styles?: string[]): Observable<Type<T>>;
    destroyDynamicComponent<T>(_componentType: Type<T>): void;
    getComponentDef<T>(componentType: Type<T>): ɵComponentDef<T>;
    private createAndCompileDynamicComponent;
}
