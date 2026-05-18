import type { User } from '../types/user';
import UserItem from './UserItem';

type UserListProps = {
    users: User[];
};

// 従業員リストコンポーネント
const UserList = ({ users }: UserListProps) => {
    return (
        <div className="w-full">
            <ul>
                {users.map((user) => (
                    <li key={user.id}>
                        <UserItem user={user} />
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default UserList;
