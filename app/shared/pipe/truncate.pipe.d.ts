import { PipeTransform } from '@angular/core';
export declare class TruncatePipe implements PipeTransform {
    transform(text: string, wordwise: boolean, max: any, tail: string): string;
}
