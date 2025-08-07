import { PipeTransform } from '@angular/core';
export declare class KeyboardShortcutPipe implements PipeTransform {
    private window;
    constructor(window: Window);
    transform(value: string): string;
}
