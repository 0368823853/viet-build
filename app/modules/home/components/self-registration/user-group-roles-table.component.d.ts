import { AfterViewInit, ChangeDetectorRef, ElementRef, EventEmitter, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { TranslateService } from '@ngx-translate/core';
import { MatDialog } from '@angular/material/dialog';
import { DialogService } from '@core/services/dialog.service';
import { SelfRegistrationPermissionDatasource } from '../../models/datasource/self-registration-permission-datasource';
import { GroupPermissionService } from '@app/core/http/group-permission.service';
import { GroupPermissionModels } from '@app/shared/models/group-permission.models';
import { GroupPermissionInfo, PermissionInfo } from '@app/shared/models/roles.models';
import { RoleTabComponent } from '../role/role-tab.component';
import { RoleService } from '@app/core/http/role.service';
/**
 * Created by: TienPVd on 25/4/2025
 * BKAV_FE_17, IOTT-2764: [Self Register] Code giao diện
 * Component table hiển thị và quản lý danh sách User Group Roles, chỉ xử lý lưu trữ và xử lý dữ liệu ở phía front-end
 */
export declare class UserGroupRolesTableComponent extends RoleTabComponent implements AfterViewInit, OnInit, OnChanges {
    protected store: Store<AppState>;
    translate: TranslateService;
    dialog: MatDialog;
    private groupPermissionService;
    groupPermissions: Array<GroupPermissionModels>;
    groupPermissionChanged: EventEmitter<GroupPermissionModels[]>;
    displayedColumns: string[];
    dataSource: SelfRegistrationPermissionDatasource;
    constructor(store: Store<AppState>, translate: TranslateService, dialog: MatDialog, dialogService: DialogService, cd: ChangeDetectorRef, elementRef: ElementRef, roleService: RoleService, groupPermissionService: GroupPermissionService);
    ngOnChanges(changes: SimpleChanges): void;
    openPermissionDialog($event: Event, permission?: PermissionInfo | GroupPermissionInfo): void;
    updateData(reload?: boolean): void;
    deletePermission($event: Event, permission: PermissionInfo | GroupPermissionInfo): void;
    deletePermissions($event: Event): void;
    private mapToGroupPermissionModels;
    private removeGroupPermission;
    private shallowEqualPermission;
}
