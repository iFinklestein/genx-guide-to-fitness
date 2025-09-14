import { createClient } from '@base44/sdk';
// import { getAccessToken } from '@base44/sdk/utils/auth-utils';

// Create a client with authentication required
export const base44 = createClient({
  appId: "68c60b8f461b39fe3c8014f8", 
  requiresAuth: true // Ensure authentication is required for all operations
});
