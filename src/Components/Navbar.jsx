import "./Navbar.css"
import {Link} from 'react-router-dom'
function Navbar() {
    return (
        <div id='navbar'>
            <h2>Niha's Website</h2>
            <div id='nav_links'>
                {/* <a href="/">Home</a> */}
                <Link to='/about'><span>About</span></Link>
                <Link to='/contact'><span>Contact</span></Link>
                <Link to='recipes'><span>Recipes</span></Link>
                <Link to="/product"><span>Product</span></Link>

                
            </div></div>
    )
}
export default Navbar