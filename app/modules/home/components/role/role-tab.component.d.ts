import { PermissionInfo } from "@shared/models/roles.models";
import { PermissionTabComponent } from "@home/components/role/permission-tab.component";
export declare class RoleTabComponent extends PermissionTabComponent {
    displayedColumns: string[];
    openPermissionDialog($event: Event, permission?: PermissionInfo): void;
    updateData(reload?: boolean): void;
}
