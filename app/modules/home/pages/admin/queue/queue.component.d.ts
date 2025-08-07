import { ChangeDetectorRef } from '@angular/core';
import { EntityType } from '@shared/models/entity-type.models';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { EntityComponent } from '@home/components/entity/entity.component';
import { QueueInfo } from '@shared/models/queue.models';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { TranslateService } from '@ngx-translate/core';
import { EntityTableConfig } from '@home/models/entity/entities-table-config.models';
export declare class QueueComponent extends EntityComponent<QueueInfo> {
    protected store: Store<AppState>;
    protected translate: TranslateService;
    protected entityValue: QueueInfo;
    protected entitiesTableConfigValue: EntityTableConfig<QueueInfo>;
    protected cd: ChangeDetectorRef;
    fb: UntypedFormBuilder;
    entityForm: UntypedFormGroup;
    entityType: typeof EntityType;
    submitStrategies: string[];
    processingStrategies: string[];
    constructor(store: Store<AppState>, translate: TranslateService, entityValue: QueueInfo, entitiesTableConfigValue: EntityTableConfig<QueueInfo>, cd: ChangeDetectorRef, fb: UntypedFormBuilder);
    ngOnInit(): void;
    buildForm(entity: QueueInfo): UntypedFormGroup;
    hideDelete(): boolean;
    updateForm(entity: QueueInfo): void;
    prepareFormValue(formValue: any): any;
    onQueueIdCopied($event: any): void;
}
