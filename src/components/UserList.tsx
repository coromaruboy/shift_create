import type { User } from '../types/user';
import UserItem from './UserItem';

type UserListProps = {
    users: User[];
};

// 従業員リストコンポーネント
const UserList = ({ users }: UserListProps) => {
    return (
        <div>
            <div>
                <div>名前</div>
                <div>生年月日</div>
                <div>住所</div>
            </div>
            {users.map((user) => (
                <UserItem key={user.id} user={user} />
            ))}
        </div>
    );
};

export default UserList;
