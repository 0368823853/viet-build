import { WidgetSettings } from '@shared/models/widget.models';
import { UpdateMultipleAttributesWidgetSettingsComponent } from "@home/components/widget/lib/settings/input/update-multiple-attributes-widget-settings.component";
/**
 * Bkav HoanNTH: IOTT-1859: Quản lý Object Form setting của create widget
 * Mặc định updateAllValues: true và fieldsAlignment: 'column'
 * Ẩn lựa chọn updateAllValues trong html
 */
export declare class CreateEntityWithAttributesWidgetSettingsComponent extends UpdateMultipleAttributesWidgetSettingsComponent {
    protected defaultSettings(): WidgetSettings;
}
