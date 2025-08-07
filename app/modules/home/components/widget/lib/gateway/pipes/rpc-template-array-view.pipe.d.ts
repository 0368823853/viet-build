import { PipeTransform } from '@angular/core';
export declare class RpcTemplateArrayViewPipe implements PipeTransform {
    transform(values: {
        value: string | boolean | number;
    }[]): string;
}
