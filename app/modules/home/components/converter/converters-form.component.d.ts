import { ChangeDetectorRef, EventEmitter } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { ConvertersModels, ConverterType } from "@shared/models/converters.models";
import { UtilsService } from "@core/services/utils.service";
import { ScriptLanguage } from "@shared/models/rule-node.models";
import { ConvertersService } from "@core/http/converters.service";
import { EntityComponent } from "@home/components/entity/entity.component";
import { Store } from "@ngrx/store";
import { AppState } from "@core/core.state";
import { TranslateService } from "@ngx-translate/core";
import { EntityTableConfig } from "@home/models/entity/entities-table-config.models";
import { MatDialog } from '@angular/material/dialog';
export declare class ConvertersFormComponent extends EntityComponent<ConvertersModels> {
    protected store: Store<AppState>;
    protected translate: TranslateService;
    protected entityValue: ConvertersModels;
    protected entitiesTableConfigValue: EntityTableConfig<ConvertersModels>;
    protected cd: ChangeDetectorRef;
    private utils;
    protected fb: UntypedFormBuilder;
    private converterService;
    private dialog;
    converterFormGroup: UntypedFormGroup;
    types: ConverterType[];
    converterType: typeof ConverterType;
    decoderJsDefault: string;
    decoderTbelDefault: string;
    encoderJsDefault: string;
    encoderTbelDefault: string;
    typeUplink: boolean;
    scriptLang: typeof ScriptLanguage;
    nameChange: EventEmitter<string>;
    constructor(store: Store<AppState>, translate: TranslateService, entityValue: ConvertersModels, entitiesTableConfigValue: EntityTableConfig<ConvertersModels>, cd: ChangeDetectorRef, utils: UtilsService, fb: UntypedFormBuilder, converterService: ConvertersService, dialog: MatDialog);
    setDefaultScript(): void;
    getTypeConverter(): ConverterType;
    buildForm(entity: ConvertersModels): UntypedFormGroup;
    /**
     * /HuyenDTTk: #IOTP-89: Chỉ phục vụ viêc update dữ liệu lên Dialog Add Data Converter khi tạo mới Converter từ Integration Details(Uplink/Downlink).
     * -Không liên quan Add(+) từ tab Data converters.
     * -entity.name: có giá trị
     * -Dialog Add Data Converter hiển thị ns:
     *   +Hiện sẵn Name(Uplink/Downlink)   <lấy từ Integration Details>
     *   +Tạo mới Uplink data converter: Tại type: hiện Uplink và disable, k cho sửa.
     *   +Tạo mới Downlink data converter: Tại type: hiện Downlink và disable, k cho sửa.
     * @param entity
     */
    updateForm(entity: ConvertersModels): void;
    testScript(): void;
    updateScript(data: string): void;
    protected readonly ConverterType: typeof ConverterType;
    changeName(): void;
}
