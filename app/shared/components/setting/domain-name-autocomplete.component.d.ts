import { EventEmitter, OnInit } from '@angular/core';
import { ControlValueAccessor, UntypedFormBuilder } from '@angular/forms';
import { Store } from '@ngrx/store';
import { AppState } from '@app/core/core.state';
import { TranslateService } from '@ngx-translate/core';
import { EntityService } from '@core/http/entity.service';
import { DomainInfo } from '@app/shared/public-api';
import { EntityAutocompleteComponent } from '../entity/entity-autocomplete.component';
import { MatDialog } from '@angular/material/dialog';
import { UserPermissionsService } from "@core/http/user-permissions.service";
/**
 * Create by TienPVd on 23/06/2025
 * BKAV_FE_17, IOTT-2764: [Self Register] Code giao diện
 * Thêm mới DomainNameAutocompleteComponent để sử dụng chung
 */
export declare class DomainNameAutocompleteComponent extends EntityAutocompleteComponent implements ControlValueAccessor, OnInit {
    translate: TranslateService;
    private userPermissionService;
    private dialog;
    newDomainCreated: EventEmitter<DomainInfo>;
    allowCreateDomain: boolean;
    constructor(store: Store<AppState>, translate: TranslateService, userPermissionService: UserPermissionsService, // Bkav NhatNT: IOTT-3464 : thêm
    dialog: MatDialog, entityService: EntityService, fb: UntypedFormBuilder);
    ngOnInit(): void;
    load(): void;
    createNew($event: any): void;
}
