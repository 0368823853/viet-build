import { PipeTransform } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
export declare class DateAgoPipe implements PipeTransform {
    private translate;
    constructor(translate: TranslateService);
    transform(value: string | number | Date, args?: any): string;
}
