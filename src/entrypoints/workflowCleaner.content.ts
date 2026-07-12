import { workflowCleanerModule } from '@/modules/workflow-cleaner';

export default defineContentScript({
    matches: ['*://*.google.com/*'],
    main() {
        workflowCleanerModule.init();
    },
}); 