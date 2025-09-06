import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  MDBBtn,
  MDBContainer,
  MDBRow,
  MDBCol,
  MDBCard,
  MDBCardBody,
  MDBCardImage,
  MDBInput,
  MDBIcon,
  MDBCheckbox
}
from 'mdb-react-ui-kit';

function Register() {
    const[username,setUsername]=useState('');
    const[email,setEmail]=useState('');
    const[password,setPassword]=useState('');
    const[confirm_password,setConfirmPassword]=useState('');
    const [setData,setAllData]=useState([]);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const handleSubmit=async(e)=>{
        e.preventDefault();
        const data={
            username:username,
            email:email,
            password:password,
            confirm_password:confirm_password
        }
        if (password !== confirm_password) {
            setError('Passwords do not match!');
            return;
        }
        console.log(data)
        setAllData((prevData)=>[...prevData,data]);
        try {
            const response = await fetch('http://127.0.0.1:8000/auth/register/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();
            console.log('Server response:', result);
        navigate('/login');
        //setAllData([...setData,data])
        setUsername('');
        setEmail('');
        setPassword('');
        setConfirmPassword('');
    } catch (err) {
        console.error('Error posting data:', err);
    }
    }


    
  return (
    <MDBContainer fluid>

      <MDBCard className='text-black m-5' style={{borderRadius: '25px'}}>
        <MDBCardBody>
          <MDBRow>
            <MDBCol md='10' lg='6' className='order-2 order-lg-1 d-flex flex-column align-items-center'>

              <p className="text-center h1 fw-bold mb-5 mx-1 mx-md-4 mt-4">Sign up</p>

              <div className="d-flex flex-row align-items-center mb-4 ">
                <MDBIcon fas icon="user me-3" size='lg'/>
                <MDBInput label='Your User Name' value={username} onChange={(e)=>setUsername(e.target.value)} id='form1' type='text' className='w-100'/>
              </div>

              <div className="d-flex flex-row align-items-center mb-4">
                <MDBIcon fas icon="envelope me-3" size='lg'/>
                <MDBInput label='Your Email' value={email} onChange={(e)=>setEmail(e.target.value)} id='form2' type='email'/>
              </div>

              <div className="d-flex flex-row align-items-center mb-4">
                <MDBIcon fas icon="lock me-3" size='lg'/>
                <MDBInput label='Password'value={password} onChange={(e)=>setPassword(e.target.value)} id='form3' type='password'/>
              </div>
              {error && <p style={{color: 'red', marginTop: '-10px', marginBottom: '10px'}}>{error}</p>}
              <div className="d-flex flex-row align-items-center mb-4">
                <MDBIcon fas icon="key me-3" size='lg'/>
                <MDBInput label='Repeat your password' id='form4' value={confirm_password} onChange={(e)=>setConfirmPassword(e.target.value)} type='password'/>
              </div>

             

              <MDBBtn className='mb-4' size='lg' onClick={handleSubmit}>Register</MDBBtn>
              <p>
        Already have an account? <Link to="/login">Login here</Link>
      </p>
            </MDBCol>

            <MDBCol md='10' lg='6' className='order-1 order-lg-2 d-flex align-items-center'>
              <MDBCardImage src='https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-registration/draw1.webp' fluid/>
            </MDBCol>

          </MDBRow>
        </MDBCardBody>
      </MDBCard>


    </MDBContainer>
  );
}

export default Register;