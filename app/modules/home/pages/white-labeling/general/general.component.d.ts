import { OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from "@angular/forms";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { ActivatedRoute, Router } from "@angular/router";
import { TranslateService } from "@ngx-translate/core";
import { WhiteLabelingService } from "@core/http/white-labeling.service";
import { GeneralWhiteLabelParam } from "@shared/models/white-labeling.models";
import { PageComponent } from "@shared/components/page.component";
import { HasConfirmForm } from "@core/guards/confirm-on-exit.guard";
import { DialogService } from "@core/services/dialog.service";
import { MatDialog } from "@angular/material/dialog";
import { LogoService } from "@core/services/logo.service";
import { TitleService } from "@core/services/title.service";
import { GeneralWhitelabelService } from "@core/services/general-whitelabel.service";
/**
 * Create by VietNTb
 * Bkav VietNTb: BKAV_FE_23: IOTT-3242: [White label - General] Code giao diện
 */
export declare class GeneralComponent extends PageComponent implements OnInit, HasConfirmForm {
    protected store: Store<AppState>;
    protected router: Router;
    protected route: ActivatedRoute;
    protected translate: TranslateService;
    fb: FormBuilder;
    protected whiteLabelingService: WhiteLabelingService;
    protected dialogService: DialogService;
    protected dialog: MatDialog;
    protected logoService: LogoService;
    protected titleService: TitleService;
    protected generalService: GeneralWhitelabelService;
    protected window: Window;
    protected whitelabelForm: FormGroup;
    thingsboardVersion: string;
    whiteLabelParam: GeneralWhiteLabelParam;
    constructor(store: Store<AppState>, router: Router, route: ActivatedRoute, translate: TranslateService, fb: FormBuilder, whiteLabelingService: WhiteLabelingService, dialogService: DialogService, dialog: MatDialog, logoService: LogoService, titleService: TitleService, generalService: GeneralWhitelabelService, window: Window);
    ngOnInit(): void;
    resetToDefault($event: Event): void;
    confirmForm(): FormGroup;
    protected getCustomCssControl(): any;
    openCustomCssDialog($event: Event): void;
    saveGeneral(): void;
    buildGeneralWhiteLabelParam(value: any): GeneralWhiteLabelParam;
    getTypeFromHex(hex: string | null): string | null;
    onPrimaryColorChange(entry: any): void;
    onAccentColorChange(entry: any): void;
    preview(): void;
    protected patchFormWithWhiteLabelParam(param: GeneralWhiteLabelParam | null): void;
    protected patchSharedFieldsToForm(form: FormGroup, param: Partial<GeneralWhiteLabelParam>): void;
    getHexFromType(type: string): string | undefined;
}
