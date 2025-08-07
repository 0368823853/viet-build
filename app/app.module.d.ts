import { UrlSerializer, UrlTree } from '@angular/router';
export default class TbUrlSerializer implements UrlSerializer {
    private _defaultUrlSerializer;
    parse(url: string): UrlTree;
    serialize(tree: UrlTree): string;
}
export declare class PageNotFoundRoutingModule {
}
export declare class AppModule {
}
