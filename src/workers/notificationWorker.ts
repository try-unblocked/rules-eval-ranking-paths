// Violation: No SIGTERM/SIGINT handlers for graceful shutdown

interface Notification {
  id: string;
  userId: string;
  message: string;
  channel: 'email' | 'push' | 'sms';
}

export async function processNotifications(): Promise<void> {
  // Violation: No shutdown flag, will run forever with no way to stop gracefully
  while (true) {
    const notifications = await fetchPendingNotifications();

    for (const notification of notifications) {
      await sendNotification(notification);
    }

    await new Promise(resolve => setTimeout(resolve, 5000));
  }
}

async function fetchPendingNotifications(): Promise<Notification[]> {
  return [];
}

async function sendNotification(notification: Notification): Promise<void> {
  console.log(`Sending ${notification.channel} to ${notification.userId}`);
}
