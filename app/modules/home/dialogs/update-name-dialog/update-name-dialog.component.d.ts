import { MatDialogRef } from "@angular/material/dialog";
import { CustomMenuService } from "@core/http/custom-menu.service";
/**
 * Create by VietNTb
 * BKAV_FE_19, IOTT-2917: [White lable - custom menu] Làm chức năng edit name
 */
export declare class UpdateNameDialogComponent {
    data: {
        id: string;
        name: string;
    };
    private customMenuService;
    dialogRef: MatDialogRef<UpdateNameDialogComponent>;
    name: string;
    constructor(data: {
        id: string;
        name: string;
    }, customMenuService: CustomMenuService, dialogRef: MatDialogRef<UpdateNameDialogComponent>);
    saveEditName(): void;
}
