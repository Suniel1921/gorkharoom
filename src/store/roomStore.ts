import { create } from 'zustand';
import { Room } from '../types/room';

interface RoomStore {
    rooms: Room[];
    featuredRooms: Room[];
    currentRoom: Room | null;
    isLoading: boolean;
    error: string | null;
    selectedCategory: string;
    fetchAllRooms: () => Promise<void>;
    fetchAllRoomsAdmin: () => Promise<void>;
    fetchFeaturedRooms: () => Promise<void>;
    fetchRoomBySlug: (slug: string) => Promise<void>;
    fetchOwnerRooms: () => Promise<void>;
    setSelectedCategory: (category: string) => void;
    createRoom: (formData: FormData) => Promise<{ success: boolean; message?: string }>;
    updateRoom: (id: string, formData: FormData) => Promise<{ success: boolean; message?: string }>;
    deleteRoom: (id: string) => Promise<{ success: boolean; message?: string }>;
    toggleAvailability: (id: string) => Promise<{ success: boolean; message?: string }>;
    updateRoomStatus: (id: string, status: 'approved' | 'pending' | 'rejected', rejectionReason?: string) => Promise<{ success: boolean; message?: string }>;
    fetchAdminReports: () => Promise<void>;
    adminReports: any | null;
}

const API_BASE_URL = `${import.meta.env.VITE_API_URL}/rooms`;

const mapRoomData = (room: any): Room => ({
    ...room,
    id: room._id,
    ownerName: room.ownerId?.name || 'Unknown Owner',
    ownerPhone: room.ownerId?.phoneNumber || room.ownerPhone || 'N/A',
    ownerId: typeof room.ownerId === 'object' ? room.ownerId._id : room.ownerId
});

export const useRoomStore = create<RoomStore>((set, get) => ({
    rooms: [],
    featuredRooms: [],
    currentRoom: null,
    isLoading: false,
    error: null,
    selectedCategory: 'all',
    adminReports: null,

    setSelectedCategory: (category: string) => {
        set({ selectedCategory: category });
    },

    fetchAllRooms: async () => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetch(API_BASE_URL, { credentials: 'include' });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || 'Failed to fetch rooms');

            const roomsData = Array.isArray(data) ? data : (data.rooms || []);
            const mappedRooms = roomsData.map(mapRoomData);

            set({ rooms: mappedRooms, isLoading: false });
        } catch (error: any) {
            set({ error: error.message, isLoading: false });
        }
    },

    fetchFeaturedRooms: async () => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetch(API_BASE_URL, { credentials: 'include' });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || 'Failed to fetch rooms');

            const roomsData = Array.isArray(data) ? data : (data.rooms || []);
            const mappedRooms = roomsData.map(mapRoomData).slice(0, 3);

            set({ featuredRooms: mappedRooms, isLoading: false });
        } catch (error: any) {
            set({ error: error.message, isLoading: false });
        }
    },

    fetchAllRoomsAdmin: async () => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetch(`${API_BASE_URL}/admin/all`, { credentials: 'include' });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || 'Failed to fetch admin rooms');

            const mappedRooms = data.map(mapRoomData);

            set({ rooms: mappedRooms, isLoading: false });
        } catch (error: any) {
            set({ error: error.message, isLoading: false });
        }
    },

    fetchRoomBySlug: async (slug: string) => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetch(`${API_BASE_URL}/${slug}`, { credentials: 'include' });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || 'Room not found');

            const mappedRoom = mapRoomData(data);

            set({ currentRoom: mappedRoom, isLoading: false });
        } catch (error: any) {
            set({ error: error.message, isLoading: false });
        }
    },

    fetchOwnerRooms: async () => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetch(`${API_BASE_URL}/owner/room`, {
                credentials: 'include'
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || 'Failed to fetch owner rooms');

            const mappedRooms = data.map(mapRoomData);

            set({ rooms: mappedRooms, isLoading: false });
        } catch (error: any) {
            set({ error: error.message, isLoading: false });
        }
    },

    createRoom: async (formData: FormData) => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetch(API_BASE_URL, {
                method: 'POST',
                body: formData,
                credentials: 'include'
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || 'Failed to create room');

            set({ isLoading: false });
            return { success: true };
        } catch (error: any) {
            set({ error: error.message, isLoading: false });
            return { success: false, message: error.message };
        }
    },

    updateRoom: async (id: string, formData: FormData) => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetch(`${API_BASE_URL}/${id}`, {
                method: 'PUT',
                body: formData,
                credentials: 'include'
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || 'Failed to update room');

            set({ isLoading: false });
            return { success: true };
        } catch (error: any) {
            set({ error: error.message, isLoading: false });
            return { success: false, message: error.message };
        }
    },

    deleteRoom: async (id: string) => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetch(`${API_BASE_URL}/${id}`, {
                method: 'DELETE',
                credentials: 'include'
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || 'Failed to delete room');

            set(state => ({
                rooms: state.rooms.filter(r => r.id !== id),
                isLoading: false
            }));
            return { success: true };
        } catch (error: any) {
            set({ error: error.message, isLoading: false });
            return { success: false, message: error.message };
        }
    },

    toggleAvailability: async (id: string) => {
        try {
            const response = await fetch(`${API_BASE_URL}/${id}/availability`, {
                method: 'PATCH',
                credentials: 'include'
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || 'Failed to toggle availability');

            set(state => ({
                rooms: state.rooms.map(r => r.id === id ? { ...r, availability: { ...r.availability, available: data.available } } : r)
            }));
            return { success: true };
        } catch (error: any) {
            return { success: false, message: error.message };
        }
    },

    updateRoomStatus: async (id: string, status: 'approved' | 'pending' | 'rejected', rejectionReason?: string) => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetch(`${API_BASE_URL}/${id}/status`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status, rejectionReason }),
                credentials: 'include'
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || 'Failed to update room status');

            set(state => ({
                rooms: state.rooms.map(r => r.id === id ? { ...r, status, rejectionReason: status === 'rejected' ? rejectionReason : undefined } : r),
                isLoading: false
            }));
            return { success: true };
        } catch (error: any) {
            set({ error: error.message, isLoading: false });
            return { success: false, message: error.message };
        }
    },

    fetchAdminReports: async () => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetch(`${API_BASE_URL}/admin/reports`, { credentials: 'include' });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || 'Failed to fetch admin reports');

            set({ adminReports: data, isLoading: false });
        } catch (error: any) {
            set({ error: error.message, isLoading: false });
        }
    }
}));
