import { PipeTransform } from '@angular/core';
import { UtilsService } from '@core/services/utils.service';
export declare class CustomTranslatePipe implements PipeTransform {
    private utils;
    constructor(utils: UtilsService);
    transform(translationValue: string, defaultValue?: string): string;
}
