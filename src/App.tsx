import { Route, Routes } from 'react-router-dom';
import UserMenu from './components/UserMenu';
import UserForm from './components/UserForm';
import UserDetail from './components/UserDetail';

const App = () => {
    return (
        <Routes>
            <Route path="/" element={<UserMenu />} />
            <Route path="/users/new" element={<UserForm />} />
            <Route path="/users/:id" element={<UserDetail />} />
        </Routes>
    );
};
export default App;
