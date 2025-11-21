import {Link, withRouter} from 'react-router-dom'
import {FaHome, FaBriefcase, FaSignOutAlt} from 'react-icons/fa'

import Cookies from 'js-cookie'

import './index.css'

const Header = props => {
  const onClickLogout = () => {
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <nav className="nav-header">
      <div className="nav-bar-large-container">
        <Link to="/">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="website-logo-large-size"
          />
        </Link>
        <ul className="nav-menu">
          <li className="nav-manu-item">
            <Link to="/" className="nav-link">
              Home
            </Link>
          </li>
          <li className="nav-manu-item">
            <Link to="/jobs" className="nav-link">
              Jobs
            </Link>
          </li>
        </ul>
        <button
          type="button"
          className="logout-desktop-btn"
          onClick={onClickLogout}
        >
          Logout
        </button>
      </div>
      <div className="nav-bar-small-container">
        <Link to="/">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="website-logo-small-size"
          />
        </Link>
        <ul className="nav-menu">
          <li className="nav-manu-mobile-item">
            <Link to="/" className="nav-link">
              <FaHome />
            </Link>
          </li>
          <li className="nav-manu-item">
            <Link to="/jobs" className="nav-link">
              <FaBriefcase />
            </Link>
          </li>
        </ul>
        <button
          type="button"
          className="nav-mobile-btn"
          onClick={onClickLogout}
        >
          <FaSignOutAlt />
        </button>
      </div>
    </nav>
  )
}

export default withRouter(Header)
