import postre1 from '../assets/Postre1.jpg'
import postre2 from '../assets/postre2.jpg'
import postre3 from '../assets/postre3.jpg'
import postre4 from '../assets/postre4.jpg'
import postre5 from '../assets/postre5.jpg'
import postre6 from '../assets/postre6.jpg'
import postre7 from '../assets/postre7.jpg'
import postre8 from '../assets/postre8.jpg'
import postre9 from '../assets/postre9.jpg'

function Promociones(){
return(

<section className="py-5">
    <div className="container ">
<div className="text-center mb-4">
<h5 className="fw-bold text-primary">¿Te vas de viaje esta Semana Santa?</h5>
<p className="text-muted ">
    Lleva el sabor de casa postre de chocolote con leche condensada
</p>

</div>

<div className='carousel slide shadow rounded'
id='carruselPromociones'
data-bs-ride="carousel"

>
<div className="carousel-indicators">
<button type='button'
data-bs-target="#carruselPromociones"
data-bs-slide-to="0"
className='active'
aria-current="true"
aria-label='slide 1'
></button>
<button type='button'
data-bs-target="#carruselPromociones"
data-bs-slide-to="1"
className='active'
aria-current="true"
aria-label='slide 2'
></button>
<button type='button'
data-bs-target="#carruselPromociones"
data-bs-slide-to="2"
className='active'
aria-current="true"
aria-label='slide 3'
></button>
    </div>

<div className="carousel-inner">
<div className="carousel-item active">
    <a href='#'><img src={postre1} alt="copas de chocolate"
    className="d-block w-100"
    style={{height:"400px",objectfit:"cover"}} /></a>
   <div className="carousel-caption d-none d-md-block bg-dark  bg-opacity-25 rounded p-3">
    <h5 className='fw-bold'>Copas de chocolate</h5>
    <p>Para esta temporada, copa de chocolate no te quedes con las ganas. Antojate!</p>        
</div>
</div>
<div className="carousel-inner">
<div className="carousel-item">
    <a href='#'><img src={postre2} alt="copas de chocolate"
    className="d-block w-100"
    style={{height:"400px",objectfit:"cover"}} /></a>
    <div className="carousel-caption d-none d-md-block bg-dark  bg-opacity-25 rounded p-3">
      <h5 className='fw-bold'>Nuestra tartealada ¿Limon o chocolate?</h5>
    <p>Programa tu alarma! encuentra tu antojo recien horneado Visitanos</p>   
</div>
</div>
<div className="carousel-inner">
<div className="carousel-item">
    <a href='#'><img src={postre3} alt="copas de chocolate"
    className="d-block w-100"
    style={{height:"400px",objectfit:"cover"}} /></a>
    <div className="carousel-caption d-none d-md-block bg-dark  bg-opacity-25 rounded p-3">
         <h5 className='fw-bold'>Antojate y prepara tu compra </h5>
    <p>Contactanos por Whatssap 3202132555</p>  
</div>
</div>

</div>
</div>
</div>
</div>
</div>
<br />
<br />
<div className="container ">
<div className="text-center mb-4">
<h1 className="fw-bold text-primary">MENU</h1>
<div class="row g-4">

<div className="col-md-4">
      <div className="card shadow">
          <a href='#'><img src={postre4} alt=""className="img-fluid" ></img>
       </a>
        <div className="card-body">
          <h5 className="card-title">Vector pastel mesa</h5>
          
        </div>
      </div>
    </div>
    <div className="col-md-4">
      <div className="card shadow">
          <a href='#'><img src={postre5} alt="" className="card-img-top img-fluid "></img>
          
       </a>
        <div className="card-body">
          <h5 className="card-title">Postre de helado con sabor a chocolate</h5>
          
        </div>
      </div>
    </div>
    <div className="col-md-4">
      <div className="card shadow">
          <a href='#'><img src={postre6} alt="" className="card-img-top img-fluid "></img>
          
       </a>
        <div className="card-body">
          <h5 className="card-title">pasteles con bayas y frutas</h5>
          
        </div>
      </div>
    </div>

<div class="row g-4">

<div className="col-md-4">
      <div className="card shadow">
          <a href='#'><img src={postre7} alt="" className="img-fluid "></img>
          
          
       </a>
        <div className="card-body">
          <h5 className="card-title">Variedad de Postres</h5>
          
        </div>
      </div>
    </div>
<div className="col-md-4">
      <div className="card shadow">
          <a href='#'><img src={postre8} alt="" className="card-img-top img-fluid "></img>
          
       </a>
        <div className="card-body">
          <h5 className="card-title">Tortas Europeas</h5>
          
        </div>
      </div>
    </div>
    <div className="col-md-4">
      <div className="card shadow">
          <a href='#'><img src={postre9} alt="" className="card-img-top img-fluid "></img>
          
       </a>
        <div className="card-body">
          <h5 className="card-title">Lo mejor en reposteria</h5>
          
        </div>
      </div>
    </div>


</div>

</div>
</div>
</div>
</section>




)
}

export default Promociones