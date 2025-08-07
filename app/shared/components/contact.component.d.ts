import { UntypedFormGroup } from '@angular/forms';
export declare class ContactComponent {
    parentForm: UntypedFormGroup;
    isEdit: boolean;
    phoneInputDefaultCountry: string;
    constructor();
    changeCountry(countryCode: string): void;
}
