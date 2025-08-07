import { OnDestroy } from '@angular/core';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { FormBuilder, FormControl, FormGroup, FormGroupDirective, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { DialogComponent } from '@app/shared/components/dialog.component';
import { TranslateService } from '@ngx-translate/core';
import { BreakpointId, DashboardSettings, GridSettings, ViewFormatType, DashboardConfiguration } from '@app/shared/models/dashboard.models';
import { StatesControllerService } from './states/states-controller.service';
import { DashboardUtilsService } from '@core/services/dashboard-utils.service';
import { MenuSection } from "@core/services/menu.models";
import { Observable } from "rxjs";
export interface DashboardSettingsDialogData {
    settings?: DashboardSettings;
    gridSettings?: GridSettings;
    isRightLayout?: boolean;
    breakpointId?: BreakpointId;
    dashboardConfiguration?: DashboardConfiguration;
}
export declare class DashboardSettingsDialogComponent extends DialogComponent<DashboardSettingsDialogComponent, DashboardSettingsDialogData> implements OnDestroy, ErrorStateMatcher {
    protected store: Store<AppState>;
    protected router: Router;
    data: DashboardSettingsDialogData;
    private errorStateMatcher;
    dialogRef: MatDialogRef<DashboardSettingsDialogComponent, DashboardSettingsDialogData>;
    private fb;
    private translate;
    private statesControllerService;
    private dashboardUtils;
    viewFormatTypes: ViewFormatType[];
    viewFormatTypeTranslationMap: Map<ViewFormatType, string>;
    settings: DashboardSettings;
    gridSettings: GridSettings;
    isRightLayout: boolean;
    settingsFormGroup: FormGroup;
    gridSettingsFormGroup: FormGroup;
    stateControllerIds: string[];
    layoutSettingsType: string;
    submitted: boolean;
    scadaColumns: number[];
    private layoutType;
    private breakpointId;
    private destroy$;
    private stateControllerTranslationMap;
    menuItems: Array<MenuSection>;
    menuItemData: Array<MenuSection>;
    filteredDashboardStates: Observable<Array<string>>;
    menuItemComponent: any;
    constructor(store: Store<AppState>, router: Router, data: DashboardSettingsDialogData, errorStateMatcher: ErrorStateMatcher, dialogRef: MatDialogRef<DashboardSettingsDialogComponent, DashboardSettingsDialogData>, fb: FormBuilder, translate: TranslateService, statesControllerService: StatesControllerService, dashboardUtils: DashboardUtilsService);
    ngOnDestroy(): void;
    isScada(): boolean;
    get isDefaultLayout(): boolean;
    get isDefaultBreakpoint(): boolean;
    isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean;
    cancel(): void;
    save(): void;
    getStatesControllerTranslation(stateControllerId: string): string;
    private updateGridSettingsFormState;
    /**
     * Bkav HienDTk: click vao nut them menu
     * @protected
     */
    protected addMenuItem(): void;
    /**
     * Bkav HienDTk: khi value cua menu trong setting thay doi
     * @param menuItem
     */
    changeValue(menuItem: MenuSection): void;
    /**
     * Bkav HienDTk: lay state trong data
     * @private
     */
    private fetchDashboardStates;
    dashboardStateChanged(stateId: string): void;
    /**
     * Bkav HienDTk: remove menu item - IOTT-1851
     * @param index
     */
    removeMenuItem(index: number): void;
}
