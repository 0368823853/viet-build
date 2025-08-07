import { OnInit } from '@angular/core';
export declare class SocialSharePanelComponent implements OnInit {
    shareTitle: string;
    shareText: string;
    shareLink: string;
    shareHashTags: string;
    constructor();
    ngOnInit(): void;
    isShareLinkLocal(): boolean;
}
