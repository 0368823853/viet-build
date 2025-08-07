import { OnInit } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { UntypedFormGroup } from '@angular/forms';
import { UserComponent } from '@modules/home/pages/user/user.component';
import { Authority } from '@shared/models/authority.enum';
import { ActivationLinkInfo, ActivationMethod, User } from '@shared/models/user.model';
import { UserService } from '@core/http/user.service';
import { Observable } from 'rxjs';
import { DialogComponent } from '@shared/components/dialog.component';
import { Router } from '@angular/router';
import { BaseData, HasId } from "@shared/models/base-data";
import { EntityGroupInfo } from "@shared/models/entity-group.models";
export interface AddUserDialogData<T extends BaseData<HasId>> {
    tenantId: string;
    customerId: string;
    authority: Authority;
    customer?: T;
    group?: EntityGroupInfo;
}
export declare class AddUserDialogComponent extends DialogComponent<AddUserDialogComponent, User> implements OnInit {
    protected store: Store<AppState>;
    protected router: Router;
    data: AddUserDialogData<BaseData<HasId>>;
    dialogRef: MatDialogRef<AddUserDialogComponent, User>;
    protected userService: UserService;
    private dialog;
    detailsForm: UntypedFormGroup;
    user: User;
    activationMethods: string[];
    activationMethodEnum: typeof ActivationMethod;
    activationMethodTranslations: Map<ActivationMethod, string>;
    activationMethod: ActivationMethod;
    userComponent: UserComponent;
    constructor(store: Store<AppState>, router: Router, data: AddUserDialogData<BaseData<HasId>>, dialogRef: MatDialogRef<AddUserDialogComponent, User>, userService: UserService, dialog: MatDialog);
    ngOnInit(): void;
    cancel(): void;
    add(): void;
    displayActivationLink(activationLinkInfo: ActivationLinkInfo): Observable<void>;
}
