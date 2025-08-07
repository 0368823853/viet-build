export interface SignUpRequest {
    firstName?: string;
    lastName?: string;
    email?: string;
    password?: string;
    acceptPrivacyPolicy: boolean;
    acceptTermsOfUse: boolean;
}
