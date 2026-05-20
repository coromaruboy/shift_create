import { useState } from 'react';
import axios from 'axios';
import type { User } from '../types/user';
import { hasError, validateUser, type FormErrors } from '../utils/validateUser';

type UserFormProps = {
    initialUser?: User;
    onSubmit: (values: Omit<User, 'id'>) => Promise<void>;
    submitLabel: string;
};

const UserForm = ({ initialUser, onSubmit, submitLabel }: UserFormProps) => {
    const [firstName, setFirstName] = useState<string>(initialUser?.firstName ?? '');
    const [lastName, setLastName] = useState<string>(initialUser?.lastName ?? '');
    const [postcode, setPostcode] = useState<string>(initialUser?.postcode ?? '');
    const [prefecture, setPrefecture] = useState<string>(initialUser?.prefecture ?? '');
    const [municipalities, setMunicipalities] = useState<string>(initialUser?.municipalities ?? '');
    const [address, setAddress] = useState<string>(initialUser?.address ?? '');
    const [birthday, setBirthday] = useState<string>(initialUser?.birthday ?? '2000-01-01');
    const [error, setError] = useState<string | null>(null);
    const [submitted, setSubmitted] = useState<boolean>(false);

    const errors: FormErrors = submitted
        ? validateUser({
              firstName,
              lastName,
              postcode,
              prefecture,
              municipalities,
              address,
              birthday,
          })
        : {};

    const fetchAddress = async (postcode: string): Promise<void> => {
        if (postcode.length !== 7) return;

        try {
            const apiUrl: string = 'https://zipcloud.ibsnet.co.jp/api/search';
            const res = await axios(apiUrl, {
                params: { zipcode: postcode },
            });
            if (res.data.status !== 200) {
                console.log(res.data.message);
                return;
            }
            setPrefecture(res.data.results[0].address1);
            setMunicipalities(res.data.results[0].address2);
            setAddress(res.data.results[0].address3);
        } catch (e) {
            console.error(`error: ${e}`);
        }
    };

    const handleSubmit = async () => {
        setSubmitted(true);
        const values: Omit<User, 'id'> = {
            firstName: firstName,
            lastName: lastName,
            postcode: postcode,
            prefecture: prefecture,
            municipalities: municipalities,
            address: address,
            birthday: birthday,
        };
        const errs = validateUser(values);
        if (hasError(errs)) return;
        try {
            await onSubmit(values);
        } catch {
            setError('登録に失敗しました');
        }
    };

    return (
        <div className="max-w-md mx-auto p-6 space-y-4">
            <div>
                {error && <div className="bg-red-50 text-red-700 p-3 rounded">{error}</div>}
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">姓</label>
                        <input
                            maxLength={20}
                            className="w-full px-3 py-2 border border-gray-300 rounded
                                focus:outline-none focus:ring-2 focus:ring-blue-500"
                            type="text"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            placeholder="山田"
                        />
                        {errors.firstName && (
                            <p className="text-red-600 text-sm mt-1">{errors.firstName}</p>
                        )}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">名</label>
                        <input
                            maxLength={20}
                            className="w-full px-3 py-2 border border-gray-300 rounded
                                focus:outline-none focus:ring-2 focus:ring-blue-500"
                            type="text"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            placeholder="太郎"
                        />
                        {errors.lastName && (
                            <p className="text-red-600 text-sm mt-1">{errors.lastName}</p>
                        )}
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">郵便番号</label>
                    <div className="flex gap-2">
                        <input
                            maxLength={7}
                            inputMode="numeric"
                            className="px-3 py-2 border border-gray-300 rounded
                                focus:outline-none focus:ring-2 focus:ring-blue-500
                                flex-1"
                            type="text"
                            value={postcode}
                            onChange={(e) => setPostcode(e.target.value.replace(/[^\d]/g, ''))}
                            placeholder="XXXXXXX（ハイフンなし7桁の数字）"
                        />
                        <button
                            className="
                                bg-gray-200 hover:bg-gray-300 
                                text-gray-800 px-4 py-2 rounded
                                whitespace-nowrap
                            "
                            type="button"
                            onClick={() => fetchAddress(postcode)}
                        >
                            住所検索
                        </button>
                    </div>
                    {errors.postcode && (
                        <p className="text-red-600 text-sm mt-1">{errors.postcode}</p>
                    )}
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">都道府県</label>
                    <input
                        maxLength={10}
                        className="w-full px-3 py-2 border border-gray-300 rounded
                            focus:outline-none focus:ring-2 focus:ring-blue-500"
                        type="text"
                        value={prefecture}
                        onChange={(e) => setPrefecture(e.target.value)}
                        placeholder="北海道"
                    />
                    {errors.prefecture && (
                        <p className="text-red-600 text-sm mt-1">{errors.prefecture}</p>
                    )}
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">市区町村</label>
                    <input
                        maxLength={50}
                        className="w-full px-3 py-2 border border-gray-300 rounded
                            focus:outline-none focus:ring-2 focus:ring-blue-500"
                        type="text"
                        value={municipalities}
                        onChange={(e) => setMunicipalities(e.target.value)}
                    />
                    {errors.municipalities && (
                        <p className="text-red-600 text-sm mt-1">{errors.municipalities}</p>
                    )}
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">番地</label>
                    <input
                        maxLength={100}
                        className="w-full px-3 py-2 border border-gray-300 rounded
                            focus:outline-none focus:ring-2 focus:ring-blue-500"
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                    />
                    {errors.address && (
                        <p className="text-red-600 text-sm mt-1">{errors.address}</p>
                    )}
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">生年月日</label>
                    <input
                        min={'1900-01-01'}
                        max={new Date().toISOString().split('T')[0]}
                        className="w-full px-3 py-2 border border-gray-300 rounded
                            focus:outline-none focus:ring-2 focus:ring-blue-500"
                        type="date"
                        value={birthday}
                        onChange={(e) => setBirthday(e.target.value)}
                    />
                    {errors.birthday && (
                        <p className="text-red-600 text-sm mt-1">{errors.birthday}</p>
                    )}
                </div>
            </div>
            <div className="pt-4 border-t border-gray-200 flex justify-end">
                <button
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-medium"
                    type="button"
                    onClick={() => handleSubmit()}
                >
                    {submitLabel}
                </button>
            </div>
        </div>
    );
};

export default UserForm;
