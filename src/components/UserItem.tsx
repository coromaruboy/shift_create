import type { User } from '../types/user';

type UserItemProps = {
    user: User;
};

// 従業員リストに表示させる従業員コンポーネント
const UserItem = ({ user }: UserItemProps) => {
    return (
        <div>
            <div>
                <span>
                    {user.firstName} {user.lastName}
                </span>
            </div>
            <div>
                <span>{user.birthday}</span>
            </div>
            <div>
                〒{user.postcode} {user.prefecture}
                {user.municipalities}
                {user.address}
            </div>
        </div>
    );
};

export default UserItem;
