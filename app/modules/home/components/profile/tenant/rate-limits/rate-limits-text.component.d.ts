import { OnChanges, SimpleChanges } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { RateLimits } from './rate-limits.models';
export declare class RateLimitsTextComponent implements OnChanges {
    private translate;
    rateLimitsArray: Array<RateLimits>;
    disabled: boolean;
    rateLimitsText: string;
    constructor(translate: TranslateService);
    ngOnChanges(changes: SimpleChanges): void;
    private updateView;
}
