import { AfterViewInit, OnInit } from '@angular/core';
import { DialogComponent } from '@shared/components/dialog.component';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { Router } from '@angular/router';
import { MatDialogRef } from '@angular/material/dialog';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { EntityType } from '../../../../shared/models/entity-type.models';
import { GroupPermissionInfo, PermissionModel, RolesModels } from '@shared/models/roles.models';
export interface SaveGroupPermissionStateDialogData {
    isAdd: boolean;
    permission: GroupPermissionInfo;
}
/**
 * Created by: TienPVd on 25/4/2025
 * BKAV_FE_17, IOTT-2764: [Self Register] Code giao diện
 * Dialog để thêm/sửa group-permission, chỉ lưu và trả về dữ liệu tại front-end
 */
export declare class SaveGroupPermissionStateDialogComponent extends DialogComponent<SaveGroupPermissionStateDialogComponent, PermissionModel> implements AfterViewInit, OnInit {
    protected store: Store<AppState>;
    protected router: Router;
    data: SaveGroupPermissionStateDialogData;
    dialogRef: MatDialogRef<SaveGroupPermissionStateDialogComponent, PermissionModel>;
    fb: UntypedFormBuilder;
    permissionFormGroup: UntypedFormGroup;
    isAdd: boolean;
    entityType: typeof EntityType;
    role: RolesModels;
    isContainGroupOwner: false;
    constructor(store: Store<AppState>, router: Router, data: SaveGroupPermissionStateDialogData, dialogRef: MatDialogRef<SaveGroupPermissionStateDialogComponent, PermissionModel>, fb: UntypedFormBuilder);
    ngOnInit(): void;
    ngAfterViewInit(): void;
    add(): void;
    isRoleGroupSeleted(): boolean;
    cancel(): void;
}
