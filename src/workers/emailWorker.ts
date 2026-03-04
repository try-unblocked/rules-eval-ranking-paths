let isShuttingDown = false;

process.on('SIGTERM', () => {
  isShuttingDown = true;
  cleanup();
});

process.on('SIGINT', () => {
  isShuttingDown = true;
  cleanup();
});

function cleanup(): void {
  console.log('Email worker shutting down gracefully...');
  process.exit(0);
}

export async function processEmailQueue(): Promise<void> {
  while (!isShuttingDown) {
    // Process emails
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
}
