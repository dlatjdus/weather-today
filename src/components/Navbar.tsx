import { NavLink } from 'react-router-dom';

const LINKS = [
    { to: '/', label: '홈'},
    { to: '/forecast', label: '일기예보'},
    { to: '/outfit', label: '옷 추천'},
]

export const Navbar = () => {
    return (
        <div className='flex gap-3 p-4 bg-blue-300'>
            {LINKS.map(({to, label}) => (
                <NavLink
                key={to}
                to={to}
                >
                    {label}
                </NavLink>
            ))}
        </div>
    )
}