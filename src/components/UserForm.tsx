import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import type { User } from '../types/user';
import { userRepository } from '../data/userRepository';
import ReturnPage from './ReturnPage';

const UserForm = () => {
    const [firstName, setFirstName] = useState<string>('');
    const [lastName, setLastName] = useState<string>('');
    const [postcode, setPostcode] = useState<string>('');
    const [prefecture, setPrefecture] = useState<string>('');
    const [municipalities, setMunicipalities] = useState<string>('');
    const [address, setAddress] = useState<string>('');
    const [birthday, setBirthday] = useState<string>('2000-01-01');
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const fetchAddress = async (postcode: string): Promise<void> => {
        const cleanZipcode = postcode.replace('-', '');
        if (cleanZipcode.length !== 7) return;

        try {
            const apiUrl: string = 'https://zipcloud.ibsnet.co.jp/api/search';
            const res = await axios(apiUrl, {
                params: { zipcode: cleanZipcode },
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
        if (
            firstName === '' ||
            lastName === '' ||
            postcode === '' ||
            prefecture === '' ||
            municipalities === '' ||
            address === '' ||
            birthday === ''
        ) {
            return;
        }
        const user: User = {
            id: crypto.randomUUID(),
            firstName: firstName,
            lastName: lastName,
            postcode: postcode,
            prefecture: prefecture,
            municipalities: municipalities,
            address: address,
            birthday: birthday,
        };
        try {
            await userRepository.add(user);
            navigate('/');
        } catch {
            setError('登録に失敗しました');
        }
    };

    return (
        <div className="max-w-md mx-auto p-6 space-y-4">
            <ReturnPage url="/" pageName="一覧" />
            <div>
                {error && <div className="bg-red-50 text-red-700 p-3 rounded">{error}</div>}
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">姓</label>
                        <input
                            className="w-full px-3 py-2 border border-gray-300 rounded
                                focus:outline-none focus:ring-2 focus:ring-blue-500"
                            type="text"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            placeholder="山田"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">名</label>
                        <input
                            className="w-full px-3 py-2 border border-gray-300 rounded
                                focus:outline-none focus:ring-2 focus:ring-blue-500"
                            type="text"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            placeholder="太郎"
                        />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">郵便番号</label>
                    <div className="flex gap-2">
                        <input
                            className="px-3 py-2 border border-gray-300 rounded
                                focus:outline-none focus:ring-2 focus:ring-blue-500
                                flex-1"
                            type="text"
                            value={postcode}
                            onChange={(e) => setPostcode(e.target.value)}
                            placeholder="XXX-XXXX"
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
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">都道府県</label>
                    <input
                        className="w-full px-3 py-2 border border-gray-300 rounded
                            focus:outline-none focus:ring-2 focus:ring-blue-500"
                        type="text"
                        value={prefecture}
                        onChange={(e) => setPrefecture(e.target.value)}
                        placeholder="北海道"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">市区町村</label>
                    <input
                        className="w-full px-3 py-2 border border-gray-300 rounded
                            focus:outline-none focus:ring-2 focus:ring-blue-500"
                        type="text"
                        value={municipalities}
                        onChange={(e) => setMunicipalities(e.target.value)}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">番地</label>
                    <input
                        className="w-full px-3 py-2 border border-gray-300 rounded
                            focus:outline-none focus:ring-2 focus:ring-blue-500"
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">生年月日</label>
                    <input
                        className="w-full px-3 py-2 border border-gray-300 rounded
                            focus:outline-none focus:ring-2 focus:ring-blue-500"
                        type="date"
                        value={birthday}
                        onChange={(e) => setBirthday(e.target.value)}
                    />
                </div>
            </div>
            <div className="pt-4 border-t border-gray-200 flex justify-end">
                <button
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-medium"
                    type="button"
                    onClick={() => handleSubmit()}
                >
                    登録
                </button>
            </div>
        </div>
    );
};

export default UserForm;
