import type { User } from '../types/user';

export type FormErrors = {
    firstName?: string;
    lastName?: string;
    postcode?: string;
    prefecture?: string;
    municipalities?: string;
    address?: string;
    birthday?: string;
};

export const validateUser = (values: Omit<User, 'id'>): FormErrors => {
    const errors: FormErrors = {};

    if (!values.firstName.trim()) {
        errors.firstName = '姓は必須です';
    } else if (values.firstName.length > 20) {
        errors.firstName = '姓は20文字以内で入力してください';
    }

    if (!values.lastName.trim()) {
        errors.lastName = '名は必須です';
    } else if (values.lastName.length > 20) {
        errors.lastName = '名は20文字以内で入力してください';
    }

    if (!values.postcode.trim()) {
        errors.postcode = '郵便番号は必須です';
    } else if (!/^\d{7}$/.test(values.postcode)) {
        errors.postcode = '郵便番号は7桁の数字（ハイフンなし）で入力してください';
    }

    if (!values.prefecture.trim()) {
        errors.prefecture = '都道府県は必須です';
    } else if (values.prefecture.length > 10) {
        errors.prefecture = '都道府県は10文字以内で入力してください';
    }

    if (!values.municipalities.trim()) {
        errors.municipalities = '市区町村は必須です';
    } else if (values.municipalities.length > 50) {
        errors.municipalities = '市区町村は50文字以内で入力してください';
    }

    if (!values.address.trim()) {
        errors.address = '番地は必須です';
    }

    if (!values.birthday) {
        errors.birthday = '生年月日は必須です';
    } else {
        const date = new Date(values.birthday);
        const today = new Date();
        if (isNaN(date.getTime())) {
            errors.birthday = '正しい日付を入力してください';
        } else if (date > today) {
            errors.birthday = '未来の日付は指定できません';
        }
    }
    return errors;
};

export const hasError = (errors: FormErrors): boolean => Object.keys(errors).length > 0;
