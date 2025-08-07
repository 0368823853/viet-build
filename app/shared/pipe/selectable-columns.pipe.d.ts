import { PipeTransform } from '@angular/core';
import { DisplayColumn } from '@home/components/widget/lib/table-widget.models';
export declare class SelectableColumnsPipe implements PipeTransform {
    transform(allColumns: DisplayColumn[]): DisplayColumn[];
}
