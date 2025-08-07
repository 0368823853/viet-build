import { PipeTransform } from '@angular/core';
import { KeyValue } from '@angular/common';
export declare class KeyValueIsNotEmptyPipe implements PipeTransform {
    private differs;
    private differ;
    private keyValues;
    transform(input: Record<string, unknown>): Array<KeyValue<string, unknown>>;
    private makeKeyValuePair;
}
