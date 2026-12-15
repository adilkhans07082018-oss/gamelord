let queue: Promise<void> = Promise.resolve();

/**
 * Serializes Adsterra script injections so concurrent banners on the same page
 * never overwrite each other's global `atOptions` before loading.
 */
export function enqueueAdInjection(task: () => Promise<void>): void {
  queue = queue.then(task).catch(() => {});
}
