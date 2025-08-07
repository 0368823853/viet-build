import { FormBuilder } from '@angular/forms';
import { LegacySlaveConfig, ModbusSlaveInfo } from '@home/components/widget/lib/gateway/gateway-widget.models';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { Router } from '@angular/router';
import { MatDialogRef } from '@angular/material/dialog';
import { ModbusSlaveDialogAbstract } from '@home/components/widget/lib/gateway/connectors-configuration/modbus/modbus-slave-dialog/modbus-slave-dialog.abstract';
export declare class ModbusLegacySlaveDialogComponent extends ModbusSlaveDialogAbstract<ModbusLegacySlaveDialogComponent, LegacySlaveConfig> {
    protected fb: FormBuilder;
    protected store: Store<AppState>;
    protected router: Router;
    data: ModbusSlaveInfo;
    dialogRef: MatDialogRef<ModbusLegacySlaveDialogComponent, LegacySlaveConfig>;
    constructor(fb: FormBuilder, store: Store<AppState>, router: Router, data: ModbusSlaveInfo, dialogRef: MatDialogRef<ModbusLegacySlaveDialogComponent, LegacySlaveConfig>);
    protected getSlaveResultData(): LegacySlaveConfig;
    protected addFieldsToFormGroup(): void;
}
