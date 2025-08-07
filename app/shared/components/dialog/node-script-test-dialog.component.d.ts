import { AfterViewInit, ElementRef, OnInit, QueryList, Type } from '@angular/core';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, FormGroupDirective, NgForm } from '@angular/forms';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { DialogComponent } from '@shared/components/dialog.component';
import { ContentType } from '@shared/models/constants';
import { JsonContentComponent } from '@shared/components/json-content.component';
import { ScriptLanguage } from '@shared/models/rule-node.models';
import { RuleChainService } from '@core/http/rule-chain.service';
import { TranslateService } from "@ngx-translate/core";
import { ConverterType } from "../../models/converters.models";
import { isDefined } from "../../../core/utils";
export interface NodeScriptTestDialogData {
    script: string;
    scriptType: string;
    functionTitle: string;
    functionName: string;
    argNames: string[];
    scriptLang?: ScriptLanguage;
    msg?: any;
    metadata?: {
        [key: string]: string;
    };
    msgType?: string;
    helpId?: string;
    title?: string;
    titleMsgType?: string;
    labelMsgType?: string;
    labelMsg?: string;
    converterType?: string;
    htmlMsgType?: HTMLMsgType;
}
export declare enum HTMLMsgType {
    TEXT = 0,
    MESSAGE_TYPE_AUTOCOMPLETE = 1
}
/**
 * Bkav HuyenDTTk: #IOTT-253: Hàm dùng chung, để mở dialog Test Decoder/Encoder function
 * @param dialog
 * @param component
 * @param data
 * @param callback : Hàm xử lý update view khi có script trả về.
 */
export declare function openCommonTestScriptDialog<T extends NodeScriptTestDialogComponent>(dialog: MatDialog, component: Type<T>, data: NodeScriptTestDialogData, callback: (script: string) => void): import("rxjs").Subscription;
export declare class NodeScriptTestDialogComponent extends DialogComponent<NodeScriptTestDialogComponent, string> implements OnInit, AfterViewInit, ErrorStateMatcher {
    protected store: Store<AppState>;
    protected router: Router;
    data: NodeScriptTestDialogData;
    protected errorStateMatcher: ErrorStateMatcher;
    dialogRef: MatDialogRef<NodeScriptTestDialogComponent, string>;
    fb: UntypedFormBuilder;
    protected ruleChainService: RuleChainService;
    protected translate: TranslateService;
    width: string;
    height: string;
    topPanelElmRef: QueryList<ElementRef<HTMLElement>>;
    topLeftPanelElmRef: QueryList<ElementRef<HTMLElement>>;
    topRightPanelElmRef: QueryList<ElementRef<HTMLElement>>;
    bottomPanelElmRef: QueryList<ElementRef<HTMLElement>>;
    bottomLeftPanelElmRef: QueryList<ElementRef<HTMLElement>>;
    bottomRightPanelElmRef: QueryList<ElementRef<HTMLElement>>;
    payloadContent: JsonContentComponent;
    nodeScriptTestFormGroup: UntypedFormGroup;
    functionTitle: string;
    submitted: boolean;
    contentTypes: typeof ContentType;
    scriptLanguage: typeof ScriptLanguage;
    scriptLang: ScriptLanguage;
    title: any;
    titleMsgType: any;
    labelMsgType: any;
    labelMsg: any;
    protected readonly ConverterType: typeof ConverterType;
    protected readonly HTMLMsgType: typeof HTMLMsgType;
    protected readonly isDefined: typeof isDefined;
    constructor(store: Store<AppState>, router: Router, data: NodeScriptTestDialogData, errorStateMatcher: ErrorStateMatcher, //HuyenDTTk: #IOTT-253: protected
    dialogRef: MatDialogRef<NodeScriptTestDialogComponent, string>, fb: UntypedFormBuilder, ruleChainService: RuleChainService, //HuyenDTTk: #IOTT-253: protected
    translate: TranslateService);
    ngOnInit(): void;
    ngAfterViewInit(): void;
    private initSplitLayout;
    isErrorState(control: UntypedFormControl | null, form: FormGroupDirective | NgForm | null): boolean;
    cancel(): void;
    test(): void;
    protected testNodeScript(): Observable<string>;
    protected checkInputParamErrors(): boolean;
    save(): void;
}
