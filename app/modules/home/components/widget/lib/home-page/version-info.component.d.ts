import { ChangeDetectorRef, OnInit } from '@angular/core';
import { PageComponent } from '@shared/components/page.component';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { AdminService } from '@core/http/admin.service';
import { UpdateMessage } from '@shared/models/settings.models';
export declare class VersionInfoComponent extends PageComponent implements OnInit {
    protected store: Store<AppState>;
    private cd;
    private adminService;
    authUser: import("../../../../../../shared/public-api").AuthUser;
    updateMessage: UpdateMessage;
    constructor(store: Store<AppState>, cd: ChangeDetectorRef, adminService: AdminService);
    ngOnInit(): void;
}
