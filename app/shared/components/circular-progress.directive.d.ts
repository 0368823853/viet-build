import { ComponentRef, ElementRef, ViewContainerRef } from '@angular/core';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
export declare class CircularProgressDirective {
    private elementRef;
    private viewContainerRef;
    showProgressValue: boolean;
    children: JQuery<any>;
    cssWidth: any;
    set showProgress(showProgress: boolean);
    spinnerRef: ComponentRef<MatProgressSpinner>;
    constructor(elementRef: ElementRef, viewContainerRef: ViewContainerRef);
    createCircularProgress(): void;
}
