import { AuditLogTableComponent } from '@home/components/audit-log/audit-log-table.component';
import { AuditLogService } from '@core/http/audit-log.service';
import { TranslateService } from '@ngx-translate/core';
import { DatePipe } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { ActivatedRoute } from '@angular/router';
import { AttributeService } from "@core/http/attribute.service";
export declare class BkavAuditLogTableComponent extends AuditLogTableComponent {
    protected auditLogService: AuditLogService;
    protected translate: TranslateService;
    protected datePipe: DatePipe;
    protected dialog: MatDialog;
    protected store: Store<AppState>;
    protected route: ActivatedRoute;
    private attributeService;
    createdTimeColumnTitle: string;
    userNameColumnTitle: string;
    contentColumnTitle: string;
    typeColumnTitle: string;
    constructor(auditLogService: AuditLogService, translate: TranslateService, datePipe: DatePipe, dialog: MatDialog, store: Store<AppState>, route: ActivatedRoute, attributeService: AttributeService);
    initTableConfig(updateOnInit: boolean): void;
}
