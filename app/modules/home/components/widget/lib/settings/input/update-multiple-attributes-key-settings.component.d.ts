import { WidgetSettings, WidgetSettingsComponent } from '@shared/models/widget.models';
import { AbstractControl, UntypedFormArray, UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { CdkDragDrop } from '@angular/cdk/drag-drop';
export declare class UpdateMultipleAttributesKeySettingsComponent extends WidgetSettingsComponent {
    protected store: Store<AppState>;
    private fb;
    updateMultipleAttributesKeySettingsForm: UntypedFormGroup;
    constructor(store: Store<AppState>, fb: UntypedFormBuilder);
    protected settingsForm(): UntypedFormGroup;
    protected defaultSettings(): WidgetSettings;
    protected onSettingsSet(settings: WidgetSettings): void;
    protected validatorTriggers(): string[];
    protected updateValidators(emitEvent: boolean): void;
    protected doUpdateSettings(settingsForm: UntypedFormGroup, settings: WidgetSettings): void;
    private prepareSelectOptionsFormArray;
    selectOptionsFormArray(): UntypedFormArray;
    trackBySelectOption(index: number, selectOptionControl: AbstractControl): any;
    removeSelectOption(index: number): void;
    addSelectOption(): void;
    selectOptionDrop(event: CdkDragDrop<any[]>): void;
    displayErrorMessagesSection(): boolean;
}
