import { useNavigate, useParams } from 'react-router-dom';
import type { User } from '../types/user';
import { useEffect, useState } from 'react';
import { userRepository } from '../data/userRepository';
import ReturnPage from './ReturnPage';

const UserDetail = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) return;
        const load = async () => {
            try {
                const data = await userRepository.getById(id);
                setUser(data);
            } catch {
                setError('読み込みに失敗しました。');
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [id]);

    const handleDelete = async () => {
        if (!id) return;
        if (!window.confirm(`${user?.firstName} ${user?.lastName}さんを削除しますか？`)) return;
        try {
            await userRepository.remove(id);
            navigate('/');
        } catch {
            setError('削除に失敗しました');
        }
    };

    return (
        <div className="max-w-3xl mx-auto p-6">
            <ReturnPage url="/" pageName="一覧" />
            {loading && <p>読み込み中・・・</p>}
            {error && <p>{error}</p>}
            {user && (
                <div className="bg-white border border-gray-200 rounded p-6 space-y-3">
                    <div className="grid grid-cols-[120px_1fr] gap-x-3">
                        <span className="text-gray-500">氏名：</span>
                        <span className="text-gray-900">
                            {user.firstName} {user.lastName}
                        </span>
                    </div>
                    <div className="grid grid-cols-[120px_1fr] gap-x-3">
                        <span className="text-gray-500">生年月日：</span>
                        <span className="text-gray-900">{user.birthday}</span>
                    </div>
                    <div className="grid grid-cols-[120px_1fr] gap-x-3">
                        <span className="text-gray-500">郵便番号：</span>
                        <span className="text-gray-900">〒{user.postcode}</span>
                    </div>
                    <div className="grid grid-cols-[120px_1fr] gap-x-3">
                        <span className="text-gray-500">住所：</span>
                        <span className="text-gray-900">
                            {user.prefecture} {user.municipalities}
                            {user.address}
                        </span>
                    </div>
                    <button
                        className="
                            bg-red-600 text-white p-3 rounded hover:bg-red-50 hover:text-red-600
                        "
                        onClick={() => handleDelete()}
                    >
                        削除
                    </button>
                </div>
            )}
        </div>
    );
};

export default UserDetail;
