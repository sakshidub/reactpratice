import React from 'react';
import ReactDOM from 'react-dom/client';
//import { BrowserRouter } from 'react-router-dom';
import { BrowserRouter,Route,Routes } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.js";
import Welcomeapp from './apps/Welcomeapp';
import UserLogin from './apps/appmodules/users/Auth/Userlogin';
import UserForm from './apps/appmodules/users/Auth/PatientForm';
import Mainpage from './apps/appmodules/dashboard/Mainpage';
import Apperror from './apps/shares/Apperror';
import Employeepage from './apps/appmodules/dashboard/Employee';
import Homepage from './apps/appmodules/dashboard/Homepage';
import Mygraphpage from './apps/appmodules/dashboard/Mygraphpage';
import Dashboardpage from './apps/appmodules/dashboard/Dashboardpage';
import Doctorinfo from './apps/Doctorinfo';
import UserDetailspage from './apps/appmodules/dashboard/UserDetailspage';
import PiegraphPage from './apps/appmodules/dashboard/Piegraphpage';
import UserMainPage from './apps/appmodules/users/UserMainPage';




const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path='' element={<Welcomeapp/>}></Route>
      <Route path='UserMainPage' element={<UserMainPage/>}></Route>
      <Route path='UserLogin' element={<UserLogin />}></Route>
      <Route path='UserForm' element={<UserForm/>}></Route>
      <Route path='Doctorinfo' element={<Doctorinfo/>}></Route>
      <Route path='landing' element={<Mainpage/>}>
                <Route path='' element={<Homepage/>}></Route>
                <Route path='Dashboardpage' element={<Dashboardpage/>}></Route>
                <Route path='Employeepage' element={<Employeepage/>}></Route> 
                <Route path='UserDetailspage/:id' element={<UserDetailspage/>}></Route>
                <Route path='Mygraphpage' element={<Mygraphpage/>}></Route>
                <Route path='PiegraphPage' element={<PiegraphPage/>}></Route>
                <Route path='*' element={<Apperror/>}></Route>
            </Route>

      <Route path='*' element={<Apperror/>}></Route>



     
        
      
    </Routes>
    </BrowserRouter>
  </React.StrictMode>
);


//reportWebVitals();
