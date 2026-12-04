export const PERMISSIONS = {
  admin: [
    'user:read', 'user:create', 'user:update', 'user:delete',
    'product:read', 'product:create', 'product:update', 'product:delete',
    'location:manage',
    'report:read',
  ],
  worker: [
    'product:read', 'product:create', 'product:update',
    'order:read', 'order:create', 'order:update_status',
    'report:read',
  ],
  sorter: [
    'product:read',
    'placement:read', 'placement:write',
    'report:read',
  ],
};

export const ROLES = Object.keys(PERMISSIONS);

export const can = (role, permission) =>
  PERMISSIONS[role]?.includes(permission) ?? false;

export const REPORT_ACCESS = {
  admin: ['stock', 'orders', 'placement', 'activity'],
  worker: ['stock', 'orders'],
  sorter: ['stock', 'placement'],
};
