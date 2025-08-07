import { ChangeDetectorRef, OnDestroy, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { AppState } from '@app/core/core.state';
import { HasConfirmForm } from '@app/core/guards/confirm-on-exit.guard';
import { SelfRegisterService } from '@app/core/http/self-register.service';
import { DialogService } from '@app/core/public-api';
import { GroupPermissionModels } from '@app/shared/models/group-permission.models';
import { DomainInfo, PageComponent } from '@app/shared/public-api';
import { Store } from '@ngrx/store';
import { TranslateService } from '@ngx-translate/core';
/**
 * Created by: TienPVd on 25/4/2025
 * BKAV_FE_17, IOTT-2764: [Self Register] Code giao diện
 * Component chính để quản lý self register
 */
export declare class SelfRegistrationComponent extends PageComponent implements OnInit, OnDestroy, HasConfirmForm {
    protected store: Store<AppState>;
    private selfRegisterService;
    private dialogService;
    private translate;
    fb: UntypedFormBuilder;
    private cdr;
    tinyMceOptions: Record<string, any>;
    get signUpTextMessageWordCount(): number;
    selfRegisterForm: UntypedFormGroup;
    groupPermissions: Array<GroupPermissionModels>;
    private destroy$;
    constructor(store: Store<AppState>, selfRegisterService: SelfRegisterService, dialogService: DialogService, translate: TranslateService, fb: UntypedFormBuilder, cdr: ChangeDetectorRef);
    ngOnInit(): void;
    onDomainCreated(domain: DomainInfo): void;
    onGroupPermissionChanged(groupPermissions: Array<GroupPermissionModels>): void;
    save($event: Event): void;
    fetchSelfRegisterParams(): void;
    resetToDefault($event: any): void;
    confirmForm(): UntypedFormGroup;
    ngOnDestroy(): void;
}
