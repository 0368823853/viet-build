import { OnChanges, SimpleChanges, TemplateRef, ViewContainerRef } from '@angular/core';
export declare class TbStringTemplateOutletDirective<_T = unknown> implements OnChanges {
    private viewContainer;
    private templateRef;
    private embeddedViewRef;
    private context;
    tbStringTemplateOutletContext: any | null;
    tbStringTemplateOutlet: any | TemplateRef<any>;
    static ngTemplateContextGuard<T>(_dir: TbStringTemplateOutletDirective<T>, _ctx: any): _ctx is TbStringTemplateOutletContext;
    private recreateView;
    private updateContext;
    constructor(viewContainer: ViewContainerRef, templateRef: TemplateRef<any>);
    ngOnChanges(changes: SimpleChanges): void;
}
export declare class TbStringTemplateOutletContext {
    $implicit: any;
}
