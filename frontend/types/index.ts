export type Role =
	| 'super_admin'
	| 'branch_admin'
	| 'principal'
	| 'hod'
	| 'warden'
	| 'security_head'
	| 'watchman'
	| 'receptionist'
	| 'student';

export interface User {
	id: string;
	name: string;
	email: string;
	role: Role;
	phone?: string;
	department?: string;
}

export interface Visitor {
	id: string;
	name: string;
	phone: string;
	email?: string;
	purpose: string;
	isActive: boolean;
	checkInTime?: string;
	checkOutTime?: string;
	createdAt: string;
}

export interface GatePass {
	id: string;
	visitorId: string;
	status: 'pending' | 'approved' | 'rejected' | 'expired' | 'used';
	qrCode?: string;
	qrExpiresAt?: string;
	validFrom?: string;
	validUntil?: string;
	remarks?: string;
	createdAt: string;
}

export interface Notification {
	id: string;
	title: string;
	message: string;
	type: string;
	isRead: boolean;
	createdAt: string;
}

export interface DashboardStats {
	totalVisitors: number;
	activeVisitors: number;
	totalGatePasses: number;
	pendingGatePasses: number;
	totalUsers: number;
	pendingHostelRequests: number;
}
