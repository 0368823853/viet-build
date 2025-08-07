import { OnInit } from '@angular/core';
import { WhiteLabelingService } from "@core/http/white-labeling.service";
export declare class LogoComponent implements OnInit {
    private whiteLabelingService;
    logo: string;
    logoImageHeight: number;
    constructor(whiteLabelingService: WhiteLabelingService);
    ngOnInit(): void;
    gotoThingsboard(): void;
}
