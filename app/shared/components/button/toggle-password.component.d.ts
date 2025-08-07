import { AfterViewInit, ElementRef } from '@angular/core';
export declare class TogglePasswordComponent implements AfterViewInit {
    private hostElement;
    showPassword: boolean;
    hideToggle: boolean;
    private input;
    constructor(hostElement: ElementRef);
    togglePassword($event: Event): void;
    ngAfterViewInit(): void;
}
