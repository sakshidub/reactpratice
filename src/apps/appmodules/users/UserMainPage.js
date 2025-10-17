import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../../apps/css/global.css';
import { Link } from 'react-router-dom';
function UserMainPage(){
    
    return(
        <div className='profile-container d-flex flex-column align-items-center justify-content-center vh-100'>
            {/*Logo Section*/}
        <div className='logo-section text-center'>
            <h1 className='logo-text'>Medical and Clinical Centerry <br/>Your Health, Our Priority!</h1>
          
        </div>

        {/*Card Section*/}
        <div className='profile-card text-center p-4 shadow rounded-4'>
            <h5 className='mb-4'>Choose Your Profile</h5>

            <Link to ="/Doctorinfo" className='btn btn-teal w-100 mb-3'>Doctor</Link>
            <span className='fw-bold'>QR</span>
            <Link to ="/UserForm" className='btn btn-teal w-100 mt-3'>Patient</Link>
            
        </div>



        </div>

    );
}
export default UserMainPage;