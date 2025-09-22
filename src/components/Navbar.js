import React from 'react'
import PropTypes from 'prop-types'
//import { Link } from 'react-router-dom'

export default function Navbar(props) {
  const navStyle = {
    backgroundColor:
      props.theme === "green" ? "green" :
      props.theme === "brown" ? "brown" :
      props.theme === "blue"  ? "blue"  :
      props.theme === "dark"  ? "rgba(0, 12, 2, 1)" :
      "white", // default light mode
    color:
      props.theme === "green" || props.theme === "brown" || props.theme === "blue" || props.theme === "dark" 
        ? "white" 
        : "black" // default light mode
  }

  return (
    <nav className="navbar navbar-expand-lg" style={navStyle}>
      <div className="container-fluid">
        <a className="navbar-brand" href="/" style={{color:"inherit"}}>{props.title}</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a
                className="nav-link active" 
                aria-current="page" 
                href="/" 
                style={{color:"inherit"}}
              >
                Home
              </a>
            </li>
            <li className="nav-item">
              <a
                className="nav-link" 
                href="/about" 
                style={{color:"inherit"}}
              >
                <b>{props.abouttext}</b>
              </a>
            </li>
          </ul>

          {/* Switches */}
          <div className={`form-check form-switch text-${props.mode==='light'?'dark':'light'}`}>
            <input className="form-check-input" type="checkbox" role="switch" onClick={props.toggleMode} id="darkSwitch"/>
            <label className="form-check-label" htmlFor="darkSwitch">DARK MODE</label>
          </div>

          <div className={`form-check form-switch text-${props.mode==='light'?'dark':'light'}`}>
            <input className="form-check-input" type="checkbox" role="switch" onClick={props.GreenMode} id="greenSwitch"/>
            <label className="form-check-label" htmlFor="greenSwitch">GREEN MODE</label>
          </div>

          <div className={`form-check form-switch text-${props.mode==='light'?'dark':'light'}`}>
            <input className="form-check-input" type="checkbox" role="switch" onClick={props.BrownMode} id="brownSwitch"/>
            <label className="form-check-label" htmlFor="brownSwitch">BROWN MODE</label>
          </div>

          <div className={`form-check form-switch text-${props.mode==='light'?'dark':'light'}`}>
            <input className="form-check-input" type="checkbox" role="switch" onClick={props.BlueMode} id="blueSwitch"/>
            <label className="form-check-label" htmlFor="blueSwitch">BLUE MODE</label>
          </div>
        </div>
      </div>
    </nav>
  )
}

Navbar.propTypes = {
  title: PropTypes.string.isRequired,
  abouttext: PropTypes.string.isRequired
}

Navbar.defaultProps = {
  title: 'Set title here!',
  abouttext: 'About here!'
}
