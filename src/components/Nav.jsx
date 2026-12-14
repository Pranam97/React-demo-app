import { Link } from 'react-router'

function Nav(){
    return(
        <nav className="main-navigation">
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/state-events">State &amp; Events</Link></li>
                <li><Link to="/refs">Refs</Link></li>
                <li><Link to="/hooks">Hooks</Link></li>
                <li><Link to="/keys">Keys</Link></li>
            </ul>
        </nav>
    )
}
export default Nav;
