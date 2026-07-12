import { SupportModule } from '../types';

export const workflowCleanerModule: SupportModule = {
    name: 'Workflow Cleaner',
    description: 'Cleans up workflow data',
    init() {
        console.log("Workflow Cleaner foi ativado!")
    },
};