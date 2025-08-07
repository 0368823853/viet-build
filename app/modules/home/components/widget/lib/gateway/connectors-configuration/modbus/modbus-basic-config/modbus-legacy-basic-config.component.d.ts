import { ModbusBasicConfig, ModbusLegacyBasicConfig } from '@home/components/widget/lib/gateway/gateway-widget.models';
import { ModbusBasicConfigDirective } from '@home/components/widget/lib/gateway/connectors-configuration/modbus/modbus-basic-config/modbus-basic-config.abstract';
export declare class ModbusLegacyBasicConfigComponent extends ModbusBasicConfigDirective<ModbusBasicConfig, ModbusLegacyBasicConfig> {
    isLegacy: boolean;
    protected mapConfigToFormValue(config: ModbusLegacyBasicConfig): ModbusBasicConfig;
    protected getMappedValue(value: ModbusBasicConfig): ModbusLegacyBasicConfig;
}
