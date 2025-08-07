import { PipeTransform } from '@angular/core';
import { MappingValueType, OPCUaSourceType, SourceType } from '@home/components/widget/lib/gateway/gateway-widget.models';
export declare class GatewayHelpLinkPipe implements PipeTransform {
    transform(field: string, sourceType: SourceType | OPCUaSourceType, sourceTypes?: Array<SourceType | OPCUaSourceType | MappingValueType>): string;
}
