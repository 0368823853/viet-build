import { ChangeDetectorRef } from '@angular/core';
import { EntityComponent } from "@home/components/entity/entity.component";
import { IntegrationsInfo } from "@shared/models/integrations.models";
import { UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { TranslateService } from "@ngx-translate/core";
import { EntityTableConfig } from "@home/models/entity/entities-table-config.models";
import { ConverterType } from "../../../../shared/models/converters.models";
export declare class IntegrationsComponent extends EntityComponent<IntegrationsInfo> {
    protected store: Store<AppState>;
    protected translate: TranslateService;
    protected entityValue: IntegrationsInfo;
    protected entitiesTableConfigValue: EntityTableConfig<IntegrationsInfo>;
    fb: UntypedFormBuilder;
    protected cd: ChangeDetectorRef;
    protected readonly ConverterType: typeof ConverterType;
    downlinkConverterVisible: boolean;
    httpEndpointUrl: string;
    constructor(store: Store<AppState>, translate: TranslateService, entityValue: IntegrationsInfo, entitiesTableConfigValue: EntityTableConfig<IntegrationsInfo>, fb: UntypedFormBuilder, cd: ChangeDetectorRef);
    private updateFieldsBasedOnType;
    buildForm(entity: IntegrationsInfo): UntypedFormGroup;
    /**
     * HuyenDTTk: #IOTP-88: Update giá trị lên view theo formControlName
     * @param entity
     */
    updateForm(entity: IntegrationsInfo): void;
    /**
     * HuyenDTTk: #IOTP-88: Handle when pressing the button Copy Integration Id
     * @param $event
     */
    onIntegrationIdCopied($event: any): void;
    /**
     * HuyenDTTk: #IOTP-88: Handle when pressing the button Copy Http Endpoint Url
     * @param $event
     */
    onHttpEndpointUrlCopied($event: any): void;
    /**
     * HuyenDTTk: #IOTP-88: Handle when pressing the button Copy Integration Key
     * @param $event
     */
    onIntegrationKeyCopied($event: any): void;
    /**
     * HuyenDTTk: #IOTP-88: Handle when pressing the button Copy Integration Secret
     * @param $event
     */
    onIntegrationSecretCopied($event: any): void;
    /**
     * HuyenDTTk: #IOTP-89: EditMode: Always disable editing fields:
     * Integration type, HTTP endpoint URL, Integration key, Integration secret.
     */
    updateFormState(): void;
    isHTTP(): boolean;
}
