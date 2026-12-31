export const eventsManifest = {
  id: 'events',
  name: 'Events',
  version: '1.0.0',
  description: 'Create community events and allow members to register.',
  basePath: '/api/events',
  permissions: {
    list: 'public',
    read: 'public',
    create: 'authenticated',
    register: 'authenticated',
  },
  routes: [
    { method: 'POST', path: '/', action: 'createEvent' },
    { method: 'GET', path: '/', action: 'listEvents' },
    { method: 'GET', path: '/:id', action: 'getEvent' },
    { method: 'POST', path: '/:id/register', action: 'registerForEvent' },
  ],
} as const;
