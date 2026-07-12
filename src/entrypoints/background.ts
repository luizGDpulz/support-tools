export default defineBackground(() => {
  console.log('Background is running!', { id: browser.runtime.id });
});
