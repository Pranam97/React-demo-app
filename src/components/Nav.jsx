import { NavLink } from 'react-router'

function Nav(){
    return(
        <nav className="main-navigation">
            <ul>
                <li><NavLink to="/" end>Home</NavLink></li>
                <li><NavLink to="/state-events">State &amp; Events</NavLink></li>
                <li><NavLink to="/refs">Refs</NavLink></li>
                <li><NavLink to="/hooks">Hooks</NavLink></li>
                <li><NavLink to="/keys">Keys</NavLink></li>
            </ul>
        </nav>
    )
}
export default Nav;
