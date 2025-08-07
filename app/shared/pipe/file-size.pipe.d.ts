import { PipeTransform } from '@angular/core';
type unit = 'bytes' | 'KB' | 'MB' | 'GB' | 'TB' | 'PB';
type unitPrecisionMap = {
    [u in unit]: number;
};
export declare class FileSizePipe implements PipeTransform {
    private readonly units;
    transform(bytes?: number, precision?: number | unitPrecisionMap): string;
}
export {};
