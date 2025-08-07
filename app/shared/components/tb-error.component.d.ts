import { ChangeDetectorRef } from '@angular/core';
export declare class TbErrorComponent {
    private cd;
    errorValue: string;
    state: string;
    message: string;
    constructor(cd: ChangeDetectorRef);
    noMargin: boolean;
    set error(value: any);
}
