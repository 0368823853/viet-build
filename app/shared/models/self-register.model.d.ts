import { GroupPermissionModels } from './group-permission.models';
import { DomainId } from './id/domain-id';
/**
 * Created by Bkav TienPVd on 09/05/2025
 * BKAV_FE_17, IOTT-2764, [Self Register] code giao diện
 */
export interface SignupSelfRegisterModels {
    singUpTextMessage: string;
    showPrivacyPolicy: boolean;
    showTermsOfUse: boolean;
}
export interface SelfRegisterModels extends SignupSelfRegisterModels {
    adminSettingsId: string;
    domainId: DomainId;
    permissions: Array<GroupPermissionModels>;
    defaultDashboardId: string;
    privacyPolicy: string;
    termsOfUse: string;
    useEmailOtpVerification: boolean;
}
