import { useNavigate } from 'react-router-dom';

export default function useNavigation() {
    const navigate = useNavigate();

    const routes = [
        { name: 'home', path: '/pages/home' },
        { name: 'login', path: '/pages/login' },
        { name: 'armory', path: '/pages/armory'},
        { name: 'archive', path: '/pages/archive'},
        { name: 'member', path: '/pages/member'},
        { name: 'yard', path: '/pages/yard'},
        { name: 'quest', path: '/pages/quest'}
    ];

    const goTo = (name: string) => {
        const route = routes.find(r => r.name === name);
        if (!route) return;

        const token = sessionStorage.getItem('token');
        const search = token ? `?${new URLSearchParams({ jwt: token })}` : '';
        navigate(`${route.path}${search}`);
    };

    return { goTo };
}
