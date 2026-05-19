import { useEffect, useState } from 'react';
import type { User } from '../types/user';
import { userRepository } from '../data/userRepository';
import UserList from './UserList';
import { useNavigate } from 'react-router-dom';

const UserMenu = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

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

    // const handleDelete = async (id: string) => {
    //     await userRepository.remove(id);
    //     setUsers((prev) => prev.filter((u) => u.id !== id));
    // };

    return (
        <div className="max-w-3xl mx-auto p-6 space-y-4">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">従業員一覧</h1>
                <button
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    onClick={() => navigate('/users/new')}
                >
                    新規登録
                </button>
            </div>
            {loading && <p className="text-gray-500">読み込み中・・・</p>}
            {error && <p className="text-red-600">{error}</p>}
            <div
                className="
                    grid grid-cols-[0.7fr_120px_2.3fr] gap-3 px-4 py-2
                    bg-gray-50 text-sm font-medium text-gray-600
                    border-b border-gray-200
                "
            >
                <span>氏名</span>
                <span>生年月日</span>
                <span>住所</span>
            </div>
            <UserList users={users} />
        </div>
    );
};

export default UserMenu;
