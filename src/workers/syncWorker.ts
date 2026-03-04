// Violation: No graceful shutdown handling

export async function startSync(): Promise<void> {
  // No SIGTERM/SIGINT handlers
  // No cleanup on exit

  while (true) {
    try {
      await syncData();
    } catch (error) {
      console.error('Sync failed:', error);
    }

    await new Promise(resolve => setTimeout(resolve, 10000));
  }
}

async function syncData(): Promise<void> {
  // Simulated sync operation
  const startTime = Date.now();
  await new Promise(resolve => setTimeout(resolve, 2000));
  console.log(`Sync completed in ${Date.now() - startTime}ms`);
}
