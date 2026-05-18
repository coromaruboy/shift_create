import { Link } from 'react-router-dom';
import type { User } from '../types/user';

type UserItemProps = {
    user: User;
};

// 従業員リストに表示させる従業員コンポーネント
const UserItem = ({ user }: UserItemProps) => {
    return (
        <li className="border-b border-gray-200 last:border-b-0">
            <Link
                className="
                    grid grid-cols-[1fr_120px_2fr] gap-3 px-4 py-2
                    text-sm hover:bg-gray-50 transition-colors
                "
                to={`/users/${user.id}`}
            >
                <span className="font-medium text-gray-900 truncate">
                    {user.firstName} {user.lastName}
                </span>
                <span className="text-gray-500">{user.birthday}</span>
                <span className="text-gray-500 truncate">
                    〒{user.postcode} {user.prefecture}
                    {user.municipalities}
                    {user.address}
                </span>
            </Link>
        </li>
    );
};

export default UserItem;
