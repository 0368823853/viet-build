export declare class LocalStorageService {
    constructor();
    static loadInitialState(): any;
    setItem(key: string, value: any): void;
    getItem(key: string): any;
    removeItem(key: string): void;
    /** Tests that localStorage exists, can be written to, and read from. */
    testLocalStorage(): void;
}
