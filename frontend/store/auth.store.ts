import { create } from 'zustand';

interface User {
	id: string;
	name: string;
	email: string;
	role: string;
}

interface AuthStore {
	user: User | null;
	token: string | null;
	setAuth: (user: User, token: string) => void;
	logout: () => void;
	loadFromStorage: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
	user: null,
	token: null,
	setAuth: (user, token) => {
		if (typeof window !== 'undefined') {
			localStorage.setItem('vgms_token', token);
			localStorage.setItem('vgms_user', JSON.stringify(user));
		}
		set({ user, token });
	},
	logout: () => {
		if (typeof window !== 'undefined') {
			localStorage.removeItem('vgms_token');
			localStorage.removeItem('vgms_user');
		}
		set({ user: null, token: null });
	},
	loadFromStorage: () => {
		if (typeof window === 'undefined') return;
		const token = localStorage.getItem('vgms_token');
		const userStr = localStorage.getItem('vgms_user');
		if (token && userStr) {
			set({ token, user: JSON.parse(userStr) });
		}
	},
}));
