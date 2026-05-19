import axios from 'axios';
import type { User } from '../types/user';

const BASE = '/api/users';

export const userRepository = {
    async getAll(): Promise<User[]> {
        const res = await axios.get<User[]>(BASE);
        return res.data;
    },
    async add(user: User): Promise<void> {
        await axios.post(BASE, user);
    },
    async remove(id: string): Promise<void> {
        await axios.delete(`${BASE}/${id}`);
    },
    async getById(id: string): Promise<User> {
        const res = await axios.get<User>(`${BASE}/${id}`);
        return res.data;
    },
    async update(user: User): Promise<void> {
        await axios.put(`${BASE}/${user.id}`, user);
    },
};
