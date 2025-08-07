import { EventEmitter, OnInit } from '@angular/core';
export declare class DashboardToolbarComponent implements OnInit {
    toolbarOpened: boolean;
    forceFullscreen: boolean;
    triggerClick: EventEmitter<void>;
    constructor();
    ngOnInit(): void;
    onTriggerClick(): void;
}
