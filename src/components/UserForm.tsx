import { useState } from 'react';
import type { User } from '../types/user';
import axios from 'axios';

type UserFormProps = {
    onAdd: (user: Omit<User, 'id'>) => void;
};

const UserForm = ({ onAdd }: UserFormProps) => {
    const [firstName, setFirstName] = useState<string>('');
    const [lastName, setLastName] = useState<string>('');
    const [postcode, setPostcode] = useState<string>('');
    const [prefecture, setPrefecture] = useState<string>('');
    const [municipalities, setMunicipalities] = useState<string>('');
    const [address, setAddress] = useState<string>('');
    const [birthday, setBirthday] = useState<string>('2000-01-01');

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

    const handleSubmit = () => {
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
        const user: Omit<User, 'id'> = {
            firstName: firstName,
            lastName: lastName,
            postcode: postcode,
            prefecture: prefecture,
            municipalities: municipalities,
            address: address,
            birthday: birthday,
        };
        onAdd(user);
    };

    return (
        <div>
            <div>
                <div>
                    <label>姓</label>
                    <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="山田"
                    />
                    <label>名</label>
                    <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="太郎"
                    />
                </div>
                <div>
                    <label>郵便番号</label>
                    <input
                        type="text"
                        value={postcode}
                        onChange={(e) => setPostcode(e.target.value)}
                        placeholder="XXX-XXXX"
                    />
                    <button type="button" onClick={() => fetchAddress(postcode)}>
                        住所検索
                    </button>
                </div>
                <div>
                    <label>都道府県</label>
                    <input
                        type="text"
                        value={prefecture}
                        onChange={(e) => setPrefecture(e.target.value)}
                        placeholder="北海道"
                    />
                </div>
                <div>
                    <label>市区町村</label>
                    <input
                        type="text"
                        value={municipalities}
                        onChange={(e) => setMunicipalities(e.target.value)}
                    />
                </div>
                <div>
                    <label>番地</label>
                    <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                    />
                </div>
                <div>
                    <label>生年月日</label>
                    <input
                        type="date"
                        value={birthday}
                        onChange={(e) => setBirthday(e.target.value)}
                    />
                </div>
            </div>
            <div>
                <button type="button" onClick={() => handleSubmit()}>
                    登録
                </button>
            </div>
        </div>
    );
};

export default UserForm;
