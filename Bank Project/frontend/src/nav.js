import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
export default function Nav(){
    return(
        <>
        <nav class="navbar navbar-expand-lg navbar-primary">
  <a class="navbar-brand" href="#">BANK </a>
  {/* <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
    <span class="navbar-toggler-icon"></span>
  </button> */}
  <div class="collapse navbar-collapse" id="navbarNav">
    <ul class="navbar-nav">
      {/* <li class="nav-item active">
        <a class="nav-link" href="#/bank">Bank <span class="sr-only"></span></a>
      </li> */}
      <li class="nav-item">
        <a class="nav-link nav" id="nav1" href="#/register">Register</a>
      </li>
      <li class="nav-item">
        <a class="nav-link nav" href="#/login">Login</a>
      </li>
     
      <li class="nav-item">
        <a class="nav-link nav" href="#/alldata">User Data's</a>
      </li>
    </ul>
  </div>
</nav>

        </>

    )
}
