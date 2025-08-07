import { WidgetSettings } from '@shared/models/widget.models';
import { UpdateMultipleAttributesWidgetSettingsComponent } from "@home/components/widget/lib/settings/input/update-multiple-attributes-widget-settings.component";
/**
 * Bkav HoanNTH: IOTT-1859: Quản lý Object: Form setting của update widget
 * Mặc định updateAllValues: false và fieldsAlignment: 'column'
 * Ẩn lựa chọn updateAllValues trong html
 */
export declare class UpdateEntityWithAttributesWidgetSettingsComponent extends UpdateMultipleAttributesWidgetSettingsComponent {
    protected defaultSettings(): WidgetSettings;
}
