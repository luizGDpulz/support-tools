export interface SupportModule {
    name: string;
    description: string;
    init(): void;
}