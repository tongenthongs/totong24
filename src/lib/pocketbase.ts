import PocketBase from 'pocketbase';

export const POCKETBASE_URL = 'http://116.193.190.113:8090';

export const pb = new PocketBase(POCKETBASE_URL);

// Disable auto cancellation of pending requests if desired
pb.autoCancellation(false);
