import { MatDialog } from '@angular/material/dialog';
import { EntityType } from '@shared/models/entity-type.models';
import { Observable } from 'rxjs';
export declare class HomeDialogsService {
    private dialog;
    constructor(dialog: MatDialog);
    importEntities(entityType: EntityType): Observable<boolean>;
    private openImportDialogCSV;
}
