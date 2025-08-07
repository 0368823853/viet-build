import { AfterViewInit, OnInit } from '@angular/core';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { UntypedFormBuilder } from '@angular/forms';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { RuleChainService } from '@core/http/rule-chain.service';
import { NodeScriptTestDialogComponent, NodeScriptTestDialogData } from './node-script-test-dialog.component';
import { ConvertersService } from "@core/http/converters.service";
import { TranslateService } from "@ngx-translate/core";
export interface ConverterTestScriptInputParams {
    decoder: string;
    metadata: {
        [key: string]: string;
    };
    payload: string;
}
export declare class ConverterTestDialogComponent extends NodeScriptTestDialogComponent implements OnInit, AfterViewInit, ErrorStateMatcher {
    protected store: Store<AppState>;
    protected router: Router;
    data: NodeScriptTestDialogData;
    protected errorStateMatcher: ErrorStateMatcher;
    dialogRef: MatDialogRef<ConverterTestDialogComponent, string>;
    fb: UntypedFormBuilder;
    protected ruleChainService: RuleChainService;
    protected converterService: ConvertersService;
    protected translate: TranslateService;
    constructor(store: Store<AppState>, router: Router, data: NodeScriptTestDialogData, errorStateMatcher: ErrorStateMatcher, dialogRef: MatDialogRef<ConverterTestDialogComponent, string>, fb: UntypedFormBuilder, ruleChainService: RuleChainService, converterService: ConvertersService, translate: TranslateService);
    testNodeScript(): Observable<string>;
}
