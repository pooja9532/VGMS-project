import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
  boolean,
  integer,
  pgEnum,
} from 'drizzle-orm/pg-core';

export const roleEnum = pgEnum('role', [
  'super_admin',
  'branch_admin',
  'principal',
  'hod',
  'warden',
  'security_head',
  'watchman',
  'receptionist',
  'student',
]);

export const passStatusEnum = pgEnum('pass_status', [
  'pending',
  'approved',
  'rejected',
  'expired',
  'used',
]);

export const entryTypeEnum = pgEnum('entry_type', ['entry', 'exit']);

export const approvalEnum = pgEnum('approval_status', [
  'pending',
  'approved',
  'rejected',
]);

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 100 }).notNull(),
  email: varchar('email', { length: 150 }).notNull().unique(),
  password: text('password').notNull(),
  role: roleEnum('role').notNull(),
  phone: varchar('phone', { length: 20 }),
  department: varchar('department', { length: 100 }),
  branchId: uuid('branch_id'),
  isActive: boolean('is_active').default(true),
  failedLoginAttempts: integer('failed_login_attempts').default(0),
  lockedUntil: timestamp('locked_until'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const visitors = pgTable('visitors', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 100 }).notNull(),
  phone: varchar('phone', { length: 20 }).notNull(),
  email: varchar('email', { length: 150 }),
  purpose: text('purpose').notNull(),
  hostId: uuid('host_id').references(() => users.id),
  photoUrl: text('photo_url'),
  idProof: text('id_proof'),
  isActive: boolean('is_active').default(true),
  checkInTime: timestamp('check_in_time'),
  checkOutTime: timestamp('check_out_time'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const gatePasses = pgTable('gate_passes', {
  id: uuid('id').primaryKey().defaultRandom(),
  visitorId: uuid('visitor_id').references(() => visitors.id),
  issuedById: uuid('issued_by_id').references(() => users.id),
  approvedById: uuid('approved_by_id').references(() => users.id),
  status: passStatusEnum('status').default('pending'),
  qrCode: text('qr_code'),
  qrExpiresAt: timestamp('qr_expires_at'),
  validFrom: timestamp('valid_from'),
  validUntil: timestamp('valid_until'),
  remarks: text('remarks'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const hostelRequests = pgTable('hostel_requests', {
  id: uuid('id').primaryKey().defaultRandom(),
  studentId: uuid('student_id').references(() => users.id),
  reason: text('reason').notNull(),
  outDate: timestamp('out_date').notNull(),
  returnDate: timestamp('return_date').notNull(),
  wardenApproval: approvalEnum('warden_approval').default('pending'),
  hodApproval: approvalEnum('hod_approval').default('pending'),
  principalApproval: approvalEnum('principal_approval').default('pending'),
  wardenId: uuid('warden_id').references(() => users.id),
  hodId: uuid('hod_id').references(() => users.id),
  principalId: uuid('principal_id').references(() => users.id),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const notifications = pgTable('notifications', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id),
  title: varchar('title', { length: 200 }).notNull(),
  message: text('message').notNull(),
  type: varchar('type', { length: 50 }),
  isRead: boolean('is_read').default(false),
  relatedId: uuid('related_id'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const auditLogs = pgTable('audit_logs', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id),
  action: varchar('action', { length: 100 }).notNull(),
  entity: varchar('entity', { length: 50 }),
  entityId: uuid('entity_id'),
  metadata: text('metadata'),
  ipAddress: varchar('ip_address', { length: 45 }),
  createdAt: timestamp('created_at').defaultNow(),
});

export const scanLogs = pgTable('scan_logs', {
  id: uuid('id').primaryKey().defaultRandom(),
  gatePassId: uuid('gate_pass_id').references(() => gatePasses.id),
  scannedById: uuid('scanned_by_id').references(() => users.id),
  entryType: entryTypeEnum('entry_type'),
  isValid: boolean('is_valid').default(true),
  failReason: text('fail_reason'),
  scannedAt: timestamp('scanned_at').defaultNow(),
});