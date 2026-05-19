import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { User } from '../types/user';
import { userRepository } from '../data/userRepository';
import ReturnPage from './ReturnPage';
import UserForm from './UserForm';

const UserEditPage = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) return;
        const load = async () => {
            try {
                setUser(await userRepository.getById(id));
            } catch {
                setError('読み込みに失敗しました');
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [id]);

    const handleSubmit = async (values: Omit<User, 'id'>) => {
        if (!id) return;
        const updated: User = { ...values, id };
        await userRepository.update(updated);
        navigate(`/users/${id}`);
    };

    return (
        <div className="max-w-md mx-auto p-6 space-y-4">
            <ReturnPage url={`/users/${id}`} pageName="詳細" />
            <h1 className="text-2xl font-bold">従業員編集</h1>
            {loading && <p className="text-gray-500">読み込み中・・・</p>}
            {error && <p className="text-red-600">{error}</p>}
            {user && <UserForm initialUser={user} onSubmit={handleSubmit} submitLabel="更新" />}
        </div>
    );
};

export default UserEditPage;
