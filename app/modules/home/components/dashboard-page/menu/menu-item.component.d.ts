import { EventEmitter, OnInit } from '@angular/core';
import { PageComponent } from "@shared/components/page.component";
import { ControlValueAccessor, UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { Observable } from "rxjs";
import { AppState } from "@core/core.state";
import { Store } from "@ngrx/store";
import { TranslateService } from "@ngx-translate/core";
import { WidgetService } from "@core/http/widget.service";
import { MenuSection } from "@core/services/menu.models";
export declare class MenuItemComponent extends PageComponent implements OnInit, ControlValueAccessor {
    protected store: Store<AppState>;
    private translate;
    private fb;
    private widgetService;
    private propagateChange;
    expanded: boolean;
    remove: EventEmitter<any>;
    filteredDashboardStates: Observable<Array<string>>;
    linkTypeChanged: EventEmitter<string>;
    dashboardStateChanged: EventEmitter<string>;
    menuWidgetItemFormGroup: UntypedFormGroup;
    customItemEditorCompleter: import("../../../../../shared/models/ace/completion.models").TbEditorCompleter;
    functionScopeVariables: string[];
    menuItems: Array<MenuSection>;
    valueChanged: EventEmitter<MenuSection>;
    /**
     * Bkav HienDTk: set gia tri cho menu IOTT-1841
     * @param menuItem
     */
    set setMenuItem(menuItem: MenuSection);
    constructor(store: Store<AppState>, translate: TranslateService, fb: UntypedFormBuilder, widgetService: WidgetService);
    ngOnInit(): void;
    /**
     * Vì MenuSection cần có Id để trackBy: trackByMenuSection". Nhưng hiện tại #IOTT-396 chưa làm.
     * => Lấy id theo name.
     * Chuyển các ký tự thành chữ thường. Và thay thế tất cả ký tự không phải chữ cái hoặc số thành dấu "_"
     * VD: name: "Api Usage" -> id: "api_usage"
     *     name: "Hỗ trợ" -> id: "h__tr_"
     */
    private setMenuId;
    /**
     * Đăng ký callback khi giá trị của menu item thay dổi (Khi tương tác với input -thay đổi từ bên trong).
     * propagateChange được gán giá trị của hàm callback. Khi tương tác với input, propagateChange được gọi để báo có sự thay đổi giá trị.
     */
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    /**
     * Gọi khi giá trị của menu item thay đổi từ bên ngoài.
     * Cập nhập giá trị của các trường trong labelWidgetLabelFormGroup để hiển thị giá trị mới.
     * @param value
     */
    writeValue(value: MenuSection): void;
    menuItemTemp: Array<MenuSection>;
    /**
     * Gọi khi giá trị của menu item thay đổi:
     * -labelWidgetLabelFormGroup hợp lệ: gọi propagateChange báo dữ liệu thay đổi.
     */
    private updateModel;
    displayShowItemForm(): boolean;
    /**
     * Bkav HienDTk: gen key id - IOTT-1841
     */
    generateIdKey(): string;
    /**
     * Bkav HienDTk: remove du lieu thi thong bao du lieu thay doi - IOTT-1851
     */
    removeItem(): void;
}
