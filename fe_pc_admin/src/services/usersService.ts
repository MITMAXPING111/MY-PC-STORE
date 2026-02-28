import { ApiResponse } from './ordersService';

const API_BASE_URL = 'http://localhost:8080/api/v1/users';

export interface UserItem {
  userId: number;
  username?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phoneNumber?: string;
  phone?: string;
}

const displayUserName = (u: any) => {
  const name = [u?.firstName, u?.lastName].filter(Boolean).join(' ').trim();
  return name || u?.username || u?.email || `User #${u?.userId || u?.id}`;
};

export const getUserById = async (id: number): Promise<UserItem | null> => {
  const res = await fetch(`${API_BASE_URL}/${id}`);
  if (!res.ok) {
    if (res.status === 404) return null;
    throw new Error(`HTTP error! status: ${res.status}`);
  }
  const result: ApiResponse<any> = await res.json();
  const data: any = result.data && (result.data as any).data ? (result.data as any).data : result.data;
  if (!data) return null;
  return { ...data, displayName: displayUserName(data) } as any;
};

export const searchUsers = async (keyword: string): Promise<UserItem[]> => {
  const url = keyword ? `${API_BASE_URL}/search?keyword=${encodeURIComponent(keyword)}` : `${API_BASE_URL}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
  const result: ApiResponse<any> = await res.json();
  const data = result.data as any;
  const arr: any[] = Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : [];
  return arr.map((u) => ({ ...u, displayName: displayUserName(u) }));
};

