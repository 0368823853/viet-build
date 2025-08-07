import { NativeDatetimeAdapter } from '@mat-datetimepicker/core';
export declare class CustomDateAdapter extends NativeDatetimeAdapter {
    parse(value: string | number): Date;
}
