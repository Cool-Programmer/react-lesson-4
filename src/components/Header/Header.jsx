import './Header.css'
import {CTAButton} from './CTAButton/CTAButton'

function Header(props){
    return (
        <>
            <div className="container">
                <header className="d-flex flex-wrap align-items-center justify-content-center justify-content-md-between py-3 mb-4 border-bottom">
                    <a href="/" className="d-flex align-items-center col-md-3 mb-2 mb-md-0 text-dark text-decoration-none">
                        <img src={props.logoCDNUrl} width="120px" alt="Logo" />
                    </a>

                    <ul className="nav col-12 col-md-auto mb-2 justify-content-center mb-md-0">
                        {
                            Object.entries(props.menuItems).map(([label, path], index)=>(
                                <li key={index}>
                                    <a href={path} className='nav-link px-2 link-secondary'>{label}</a>
                                </li>
                            ))
                        }
                    </ul>

                    <div className="col-md-3 text-end">
                        <CTAButton buttonText="Login"/>
                        <CTAButton buttonText="Sign-up"/>
                    </div>
                </header>
            </div>
        </>
    )
}

export default Header;