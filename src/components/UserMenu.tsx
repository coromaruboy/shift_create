import { useEffect, useState } from 'react';
import type { User } from '../types/user';
import UserForm from './UserForm';
import { userRepository } from '../data/userRepository';
import UserList from './UserList';

const UserMenu = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const load = async () => {
            try {
                const data = await userRepository.getAll();
                setUsers(data);
            } catch {
                setError('読み込みに失敗しました');
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    const handleAdd = async (userFormValue: Omit<User, 'id'>) => {
        const newUser = {
            id: crypto.randomUUID(),
            ...userFormValue,
        };
        try {
            await userRepository.add(newUser);
            setUsers((prev) => [...prev, newUser]);
        } catch {
            setError('登録に失敗しました');
        }
    };

    // const handleDelete = async (id: string) => {
    //     await userRepository.remove(id);
    //     setUsers((prev) => prev.filter((u) => u.id !== id));
    // };

    return (
        <div>
            {loading && <p>読み込み中・・・</p>}
            {error && <p>{error}</p>}
            <UserForm onAdd={handleAdd} />
            <UserList users={users} />
        </div>
    );
};

export default UserMenu;
