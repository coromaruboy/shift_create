import { useNavigate } from 'react-router-dom';
import type { User } from '../types/user';
import { userRepository } from '../data/userRepository';
import ReturnPage from './ReturnPage';
import UserForm from './UserForm';

const UserNewPage = () => {
    const navigate = useNavigate();

    const handleSubmit = async (values: Omit<User, 'id'>) => {
        const newUser: User = { id: crypto.randomUUID(), ...values };
        await userRepository.add(newUser);
        navigate('/');
    };

    return (
        <div className="max-w-md mx-auto p-6 space-y-4">
            <ReturnPage url="/" pageName="一覧" />
            <h1 className="text-2xl font-bold">従業員登録</h1>
            <UserForm onSubmit={handleSubmit} submitLabel="登録" />
        </div>
    );
};

export default UserNewPage;
