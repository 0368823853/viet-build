import { PipeTransform } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
export declare class GatewayPortTooltipPipe implements PipeTransform {
    private translate;
    constructor(translate: TranslateService);
    transform(portControl: AbstractControl): string;
}
