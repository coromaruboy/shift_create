import { Route, Routes } from 'react-router-dom';
import UserMenu from './components/UserMenu';
import UserDetail from './components/UserDetail';
import UserNewPage from './components/UserNewPage';
import UserEditPage from './components/UserEditPage';

const App = () => {
    return (
        <Routes>
            <Route path="/" element={<UserMenu />} />
            <Route path="/users/new" element={<UserNewPage />} />
            <Route path="/users/:id" element={<UserDetail />} />
            <Route path="/users/:id/edit" element={<UserEditPage />} />
        </Routes>
    );
};
export default App;
