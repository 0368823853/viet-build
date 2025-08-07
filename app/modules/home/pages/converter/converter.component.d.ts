import { ChangeDetectorRef } from '@angular/core';
import { EntityComponent } from '../../components/entity/entity.component';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { TranslateService } from "@ngx-translate/core";
import { EntityTableConfig } from "@home/models/entity/entities-table-config.models";
import { ConvertersConfiguration, ConvertersModels, ConverterType } from '@app/shared/models/converters.models';
import { ScriptLanguage } from "@shared/models/rule-node.models";
import { ConvertersService } from "@core/http/converters.service";
import { MatDialog } from "@angular/material/dialog";
export declare class ConverterComponent extends EntityComponent<ConvertersModels> {
    protected store: Store<AppState>;
    protected translate: TranslateService;
    protected entityValue: ConvertersModels;
    protected entitiesTableConfigValue: EntityTableConfig<ConvertersModels>;
    fb: UntypedFormBuilder;
    protected cd: ChangeDetectorRef;
    private converterService;
    private dialog;
    converterType: ConverterType[];
    scriptLanguage: typeof ScriptLanguage;
    configuration: ConvertersConfiguration;
    constructor(store: Store<AppState>, translate: TranslateService, entityValue: ConvertersModels, entitiesTableConfigValue: EntityTableConfig<ConvertersModels>, fb: UntypedFormBuilder, cd: ChangeDetectorRef, converterService: ConvertersService, dialog: MatDialog);
    /**
     * HuyenDTTk: #IOTP-91: Config form
     * @param entity
     */
    buildForm(entity: ConvertersModels): UntypedFormGroup;
    /**
     * HuyenDTTk: #IOTP-91: Update value of form
     * @param $event
     */
    updateForm(entity: ConvertersModels): void;
    /**
     * HuyenDTTk: #IOTP-92: Edit Mode : Xét Script tương ứng với scriptLang.
     * 1.Kịch bản PRO:
     * -UPLINK:   +Hiện function Decoder.
     *               -TBEL và Java Script: function khác nhau.
     * -DOWNLINK: +Hiện function Encoder.
     *               -TBEL và Java Script: function giống nhau.
     *                    +THÊM MỚI(ADD) chọn TBEL(scriptLang mặc định): tbelEncoder: có giá trị và encoder = null.
     *                        -CHỈNH SỬA(EDIT) ở TBEL: tbelEncoder:  update giá trị và encoder vẫn là null.
     *                        -CHỈNH SỬA(EDIT) ở Java Script: Ấn nút Java Script thì hiện function Encoder mặc định. Chỉnh sửa hoặc ấn Lưu, khi đó: tbelEncoder và encoder: đều có giá trị.
     *                    +THÊM MỚI(ADD) chọn Java Script: thì tbelEncoder và encoder: đều có giá trị.
     * 2.setScript() thực hiện đổ dữ liệu vào form :tbelDecoder, decoder, tbelEncoder, encoder.
     * Vì khi chỉnh sửa xong, ấn lưu sẽ gọi EntityDetailsPanelComponent.saveEntity() để lưu dữ liệu ở form.
     */
    setScript(): void;
    /**
     * HuyenDTTk: #IOTP-91: Handle when pressing the button Copy converter Id
     * @param $event
     */
    onConverterIdCopied($event: any): void;
    /**
     * HuyenDTTk: #IOTP-91: Always disable editing with field: type
     * @param $event
     */
    updateFormState(): void;
    testScript(): void;
    updateScript(data: string): void;
    protected readonly ConverterType: typeof ConverterType;
}
