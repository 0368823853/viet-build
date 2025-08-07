import { EventEmitter, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { HelpService } from '@core/services/help.service';
export declare class HelpMarkdownComponent implements OnDestroy, OnInit, OnChanges {
    private help;
    helpId: string;
    helpContent: string;
    visible: boolean;
    style: {
        [klass: string]: any;
    };
    markdownReady: EventEmitter<void>;
    markdownText: BehaviorSubject<string>;
    markdownText$: import("rxjs").Observable<string>;
    private loadHelpPending;
    constructor(help: HelpService);
    ngOnInit(): void;
    ngOnDestroy(): void;
    ngOnChanges(changes: SimpleChanges): void;
    private loadHelpWhenVisible;
    private loadHelp;
    onMarkdownReady(): void;
    markdownClick($event: MouseEvent): void;
}
