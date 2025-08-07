import { ChangeDetectorRef } from '@angular/core';
import { UserComponent } from "@home/pages/user/user.component";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { User } from "@shared/models/user.model";
import { EntityTableConfig } from "@home/models/entity/entities-table-config.models";
import { UntypedFormBuilder } from "@angular/forms";
import { TranslateService } from "@ngx-translate/core";
import { UserPermissionsService } from "@core/http/user-permissions.service";
/**
 * Bkav PhucDVb
 */
export declare class BkavUserComponent extends UserComponent {
    protected store: Store<AppState>;
    protected entityValue: User;
    protected entitiesTableConfigValue: EntityTableConfig<User>;
    fb: UntypedFormBuilder;
    protected cd: ChangeDetectorRef;
    protected translate: TranslateService;
    protected userPermissionService: UserPermissionsService;
    constructor(store: Store<AppState>, entityValue: User, entitiesTableConfigValue: EntityTableConfig<User>, fb: UntypedFormBuilder, cd: ChangeDetectorRef, translate: TranslateService, userPermissionService: UserPermissionsService);
}
