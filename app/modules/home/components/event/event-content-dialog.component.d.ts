import { ElementRef, OnDestroy, OnInit, Renderer2 } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { Ace } from 'ace-builds';
import { DialogComponent } from '@shared/components/dialog.component';
import { Router } from '@angular/router';
import { ContentType } from '@shared/models/constants';
export interface EventContentDialogData {
    content: string;
    title: string;
    contentType: ContentType;
}
export declare class EventContentDialogComponent extends DialogComponent<EventContentDialogData> implements OnInit, OnDestroy {
    protected store: Store<AppState>;
    protected router: Router;
    data: EventContentDialogData;
    dialogRef: MatDialogRef<EventContentDialogComponent>;
    private renderer;
    eventContentEditorElmRef: ElementRef;
    content: string;
    title: string;
    contentType: ContentType;
    aceEditor: Ace.Editor;
    constructor(store: Store<AppState>, router: Router, data: EventContentDialogData, dialogRef: MatDialogRef<EventContentDialogComponent>, renderer: Renderer2);
    ngOnInit(): void;
    ngOnDestroy(): void;
    isJson(str: any): boolean;
    createEditor(editorElementRef: ElementRef, content: string): void;
    updateEditorSize(editorElement: any, content: string, editor: Ace.Editor): void;
}
