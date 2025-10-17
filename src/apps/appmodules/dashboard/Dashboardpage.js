import React, { useEffect, useState } from 'react'
import Mygraphpage from './Mygraphpage';
import PiegraphPage from './Piegraphpage'; 

function Dashboardpage() {
  const [localdata, setlocaldata] = useState([]);
  const [geye, setgeye] = useState([]);
  const [gmale, updategmale] = useState([]);
  const [gfemale, updategfemale] = useState([]);

  const getmylocadata = () => {
    //main state
    const a = JSON.parse(localStorage.getItem("apidata"));
    setlocaldata(a);

    // green eye color filter
    const b = a.filter((eyes) => {
      return eyes.eyeColor === "Green"
    });
    setgeye(b);

    // gender male filter
    const c = a.filter((g) => {
      return g.gender === "male"
    });
    updategmale(c);

    //gender female filter
    const d = a.filter((f) => {
      return f.gender === "female"
    });
    updategfemale(d);







  }
  useEffect(() => {
    getmylocadata();
  }, []);


  return (
    <div className='container-fluid'>
      <div className='row'>
        <div className='col-md-3'>
          <div class="card text-bg-primary mb-3 shadow">
            <div class="card-body">
              <h5 class="card-title">Total Patient </h5>
              <h1>{localdata?.length}</h1>
            </div>
          </div>
        </div>
        <div className='col-md-3'>
          <div class="card text-bg-success mb-3 shadow">
            <div class="card-body">
              <h5 class="card-title">Green Eyes Patient</h5>
              <h1>{geye?.length}</h1>
            </div>
          </div>
        </div>
        <div className='col-md-3'>
          <div class="card text-bg-warning mb-3 shadow">
            <div class="card-body">
              <h5 class="card-title">Total Male Patient</h5>
              <h1>{gmale?.length}</h1>
            </div>
          </div>
        </div>
        <div className='col-md-3'>
          <div class="card text-bg-danger mb-3 shadow">
            <div class="card-body">
              <h5 class="card-title">Total Female Patient</h5>
              <h1>{gfemale?.length}</h1>
            </div>
          </div>
        </div>

        <div className='col-md-7'>
          <div class="card text-bg-light mb-3 shadow">
            <div class="card-body">
              <h5 class="card-title">Data graphs</h5>
              <div style={{ width: '100%', height: '450px' }}>
                <Mygraphpage />
              </div>
            </div>
          </div>
        </div>


        <div className='col-md-5'>
          <div class="card text-bg-light mb-2 shadow">
            <div class="card-body">
              <h5 class="card-title">Graphs</h5>
              <div style={{width: '100%', height: '400px'}}>
                <PiegraphPage/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboardpage