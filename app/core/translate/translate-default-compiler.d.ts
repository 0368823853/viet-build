import { MessageFormatConfig, TranslateMessageFormatCompiler } from 'ngx-translate-messageformat-compiler';
export declare class TranslateDefaultCompiler extends TranslateMessageFormatCompiler {
    constructor(config?: MessageFormatConfig);
    compile(value: string, lang: string): (params: any) => string;
    compileTranslations(translations: any, lang: string): any;
    private defaultCompile;
    private checkIsPlural;
}
