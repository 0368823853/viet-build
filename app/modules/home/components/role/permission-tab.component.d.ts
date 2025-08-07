import { AfterViewInit, ChangeDetectorRef, ElementRef, OnInit } from '@angular/core';
import { PageComponent } from "@shared/components/page.component";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { TranslateService } from "@ngx-translate/core";
import { MatDialog } from "@angular/material/dialog";
import { EntityId } from "@shared/models/id/entity-id";
import { PageLink } from "@shared/models/page/page-link";
import { MatPaginator } from "@angular/material/paginator";
import { MatSort } from "@angular/material/sort";
import { RoleService } from "@core/http/role.service";
import { DialogService } from "@core/services/dialog.service";
import { PermissionInfo } from "@shared/models/roles.models";
export declare class PermissionTabComponent extends PageComponent implements AfterViewInit, OnInit {
    protected store: Store<AppState>;
    translate: TranslateService;
    dialog: MatDialog;
    protected dialogService: DialogService;
    private cd;
    private elementRef;
    private roleService;
    displayedColumns: string[];
    pageLink: PageLink;
    hidePageSize: boolean;
    textSearchMode: boolean;
    dataSource: any;
    activeValue: boolean;
    dirtyValue: boolean;
    entityIdValue: EntityId;
    viewsInited: boolean;
    private widgetResize$;
    set active(active: boolean);
    set entityId(entityId: EntityId);
    searchInputField: ElementRef;
    paginator: MatPaginator;
    sort: MatSort;
    constructor(store: Store<AppState>, translate: TranslateService, dialog: MatDialog, dialogService: DialogService, cd: ChangeDetectorRef, elementRef: ElementRef, roleService: RoleService);
    ngOnInit(): void;
    ngOnDestroy(): void;
    ngAfterViewInit(): void;
    updateData(reload?: boolean): void;
    enterFilterMode(): void;
    exitFilterMode(): void;
    resetSortAndFilter(update?: boolean): void;
    reloadPermissions(): void;
    addPermission($event: Event): void;
    editPermission($event: Event, permission: PermissionInfo): void;
    /**
     * Bkav HienDtk: xoa 1 permission - IOTT-986
     * @param $event
     * @param permission
     */
    deletePermission($event: Event, permission: PermissionInfo): void;
    /**
     * Bkav HienDTk: xoa nhieu permission - IOTT-986
     * @param $event
     */
    deletePermissions($event: Event): void;
    openPermissionDialog($event: Event, permission?: PermissionInfo): void;
}
