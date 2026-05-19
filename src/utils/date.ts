export const formatBirthday = (date: string): string => {
    const formatDate: string[] = date.split('-');
    return `${formatDate[0]}年${formatDate[1]}月${formatDate[2]}日`;
};
