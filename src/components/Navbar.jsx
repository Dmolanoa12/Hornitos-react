import logo from '../assets/LogoPostre1.jpg'
function Navbar(){
    return(
<nav className="navbar navbar-expand bg-cafe ">
<div className="container-fluid ps-2">
    
    <a href="" className="navbar-brand fw-bold"><img src={logo} alt="logo"className="logoNavbar rounded-circle" /></a>
    

<button
    className="navbar-toggler"
    type="butoon"
    data-bs-toggle="collapse"
    data-bs-target="#menuNavbar"
    aria-controls="menuNavbar"
    aria-expanded="false"
    aria-lavel="toggle navigation">
<span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="menuNavbar">
        <ul className="navbar-nav ms-10">
<li className="nav-item"><a href="" className="nav-link">Menu</a></li>
<li className="nav-item"><a href="" className="nav-link">Pedidos Programados</a></li>
<li className="nav-item"><a href="" className="nav-link">Visitanos</a></li>
<li className="nav-item"><a href="" className="nav-link">Contactanos</a></li>
        </ul>
        <div className="input-group ms-auto">
<input type="search" className='form-control rounded-start-pill' placeholder='¿Tienes antojos de....?'/>
<button className='btn btn-light rounded-end-pill'>

  <i className="bi bi-search"></i>


</button>
</div>
    </div>
    </div>
</nav>
    )
}

export default Navbar