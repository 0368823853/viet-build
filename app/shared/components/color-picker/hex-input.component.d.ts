import { EventEmitter } from '@angular/core';
import { Color } from '@iplab/ngx-color-picker';
export declare class HexInputComponent {
    color: Color;
    colorChange: EventEmitter<Color>;
    labelVisible: boolean;
    prefixValue: string;
    get value(): string;
    get copyColor(): string;
    get hueValue(): string;
    onHueInputChange(event: KeyboardEvent, inputValue: string): void;
    onInputChange(event: KeyboardEvent, inputValue: string): void;
}
