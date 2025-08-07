import { OnDestroy, OnInit } from '@angular/core';
import { ControlValueAccessor, UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { NotificationDeliveryMethod, NotificationUserSetting } from '@shared/models/notification.models';
export declare class NotificationSettingFormComponent implements ControlValueAccessor, OnInit, OnDestroy {
    private fb;
    disabled: boolean;
    deliveryMethods: NotificationDeliveryMethod[];
    notificationSettingsFormGroup: UntypedFormGroup;
    notificationTemplateTypeTranslateMap: Map<import("@shared/models/notification.models").NotificationType, import("@shared/models/notification.models").NotificationTemplateTypeTranslate>;
    private propagateChange;
    private valueChange$;
    constructor(fb: UntypedFormBuilder);
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    ngOnInit(): void;
    ngOnDestroy(): void;
    setDisabledState(isDisabled: boolean): void;
    getChecked(deliveryMethod?: NotificationDeliveryMethod): boolean;
    toggleDeliviryMethod(deliveryMethod: NotificationDeliveryMethod): void;
    changeInstanceTypeCheckBox(value: any): void;
    getIndeterminate(): boolean;
    writeValue(value: NotificationUserSetting): void;
    private updateModel;
}
