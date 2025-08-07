import { ElementRef, EventEmitter, OnDestroy } from '@angular/core';
import { TbContextMenuEvent } from '@shared/models/jquery-event.models';
export declare class ContextMenuDirective implements OnDestroy {
    private el;
    tbcontextmenu: EventEmitter<TbContextMenuEvent>;
    constructor(el: ElementRef);
    ngOnDestroy(): void;
}
