/**
 * Create by VietNTb
 * Bkav VietNTb: BKAV_FE_21: IOTT-3026: [White labeling - Mail template] Custom giao diện MailTemplate
 */
import { OnInit } from '@angular/core';
import { PageComponent } from "@shared/components/page.component";
import { FormBuilder, FormGroup } from "@angular/forms";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { ActivatedRoute, Router } from "@angular/router";
import { TranslateService } from "@ngx-translate/core";
import { WhiteLabelingService } from "@core/http/white-labeling.service";
import { WhiteLabeling } from "@shared/models/white-labeling.models";
import { HasConfirmForm } from "@core/guards/confirm-on-exit.guard";
export declare class MailTemplateComponent extends PageComponent implements OnInit, HasConfirmForm {
    protected store: Store<AppState>;
    private router;
    private route;
    private translate;
    fb: FormBuilder;
    whiteLabelingService: WhiteLabelingService;
    private window;
    templateKeys: string[];
    templateKeyLabels: {
        [key: string]: string;
    };
    showTemplate: boolean;
    currentWhiteLabeling: WhiteLabeling;
    tinyMceOptions: Record<string, any>;
    mailTemplateForm: FormGroup;
    private editedTemplate;
    private currentKey;
    constructor(store: Store<AppState>, router: Router, route: ActivatedRoute, translate: TranslateService, fb: FormBuilder, whiteLabelingService: WhiteLabelingService, window: Window);
    ngOnInit(): void;
    private enableMailTemplate;
    loadTemplate(key: string): void;
    private setMailTemplateFromCache;
    save(): void;
    confirmForm(): FormGroup;
}
