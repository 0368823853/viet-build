import { Observable } from 'rxjs';
import { RuleChainService } from '@core/http/rule-chain.service';
import { MatDialog } from '@angular/material/dialog';
import { ScriptLanguage } from '@shared/models/rule-node.models';
import { DebugRuleNodeEventBody } from '@shared/models/event.models';
export declare class NodeScriptTestService {
    private ruleChainService;
    dialog: MatDialog;
    constructor(ruleChainService: RuleChainService, dialog: MatDialog);
    testNodeScript(script: string, scriptType: string, functionTitle: string, functionName: string, argNames: string[], ruleNodeId: string, helpId?: string, scriptLang?: ScriptLanguage, debugEventBody?: DebugRuleNodeEventBody): Observable<string>;
    private openTestScriptDialog;
}
