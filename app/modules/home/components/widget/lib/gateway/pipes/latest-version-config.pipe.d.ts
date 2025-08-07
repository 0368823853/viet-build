import { PipeTransform } from '@angular/core';
export declare class LatestVersionConfigPipe implements PipeTransform {
    transform(configVersion: number | string): boolean;
}
