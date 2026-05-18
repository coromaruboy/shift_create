import { useNavigate } from "react-router-dom";

type ReturnPageProps = {
    url: string;
    pageName: string;
}

const ReturnPage = ({url, pageName}: ReturnPageProps) => {
    const navigate = useNavigate();
    return (
        <div>
            <button onClick={() => navigate(url)}>← {pageName}に戻る</button>
        </div>
    )
}
export default ReturnPage;