import { ViewContainerRef } from '@angular/core';
import { ControlValueAccessor } from '@angular/forms';
import { TooltipPosition } from '@angular/material/tooltip';
import { RuleChain, RuleChainType } from '@shared/models/rule-chain.models';
import { Overlay } from '@angular/cdk/overlay';
export declare class RuleChainSelectComponent implements ControlValueAccessor {
    private overlay;
    private viewContainerRef;
    tooltipPosition: TooltipPosition;
    required: boolean;
    disabled: boolean;
    ruleChainType: RuleChainType;
    ruleChain: RuleChain | null;
    panelOpened: boolean;
    private propagateChange;
    constructor(overlay: Overlay, viewContainerRef: ViewContainerRef);
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    writeValue(value: RuleChain): void;
    ruleChainIdChanged(): void;
    openRuleChainSelectPanel($event: Event): void;
    private updateView;
}
