import React, { useState } from 'react';
import {
  MDBContainer,
  MDBCol,
  MDBRow,
  MDBBtn,
  MDBIcon,
  MDBInput,
  MDBCheckbox,
  MDBCard
} from 'mdb-react-ui-kit';

import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';


function Login() {
    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');
    const [username,setUsername]=useState('');
    const [setData,setAllData]=useState([]);
    const [error, setError] = useState('');
    const [accessToken, setAccessToken] = useState(null);
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleSubmit=(async(e)=>{
        e.preventDefault();
        const data={

            email:email,
            username:username,
            password:password

        }
        console.log('data',data)

        setAllData((prevData)=>[...prevData,data]);
        try{
            const rep=await fetch('http://127.0.0.1:8000/auth/login/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
              
                credentials: 'include',
                body: JSON.stringify(data)
            })

            const result=await rep.json();
            console.log(result);
            console.log('Server Login response:', rep.status, result);
            
            if (rep.ok) {
                // Expect backend to return { access: '...' } while refresh is stored in HttpOnly cookie
                login(result.access);
                if (result.access) {
                setAccessToken(result.access);
                
                
                }
                setUsername('');
                setPassword('');
                setEmail('');
                navigate('/dashboard');
            }
                else {
                    if (rep.status === 401 || rep.status === 400) {
                        setError('Invalid email/username or password.');
                        } else {
                        setError(result.error || result.detail || 'Login failed');
                        }
                    }
                    } 

                    
        catch(err){
            console.error('Error posting  Login data:', err);
            setError('Network error - please try again.');
        }
        
        
    })
  return (
    <MDBContainer 
      fluid 
      className="p-3 my-5" 
      style={{ borderRadius: '25px', overflow: 'hidden' }}
    >
      <MDBCard className='text-black' style={{ borderRadius: '25px' }}>
        <p className="text-center h1 fw-bold mb-5 mx-1 mx-md-4 mt-4">Login</p>
        <MDBRow>

          <MDBCol col='10' md='6'>
            <img 
              src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/draw2.svg" 
              className="img-fluid" 
              alt="Phone image" 
            />
          </MDBCol>
          
          <MDBCol col='4' md='6'>
            <MDBInput wrapperClass='mb-4' label='Email address' value={email} onChange={(e)=> setEmail(e.target.value)}  id='formControlLg1' type='email' size="lg"/>
            <MDBInput wrapperClass='mb-4' label='UserName' value={username} onChange={(e)=> setUsername(e.target.value)} id='formControlLg2' type='text' size="lg"/>
            
            <MDBInput wrapperClass='mb-4' label='Password' value={password} onChange={(e)=> setPassword(e.target.value)} id='formControlLg3' type='password' size="lg"/>

            <div className="d-flex justify-content-between mx-4 mb-4">
              <MDBCheckbox name='flexCheck' id='flexCheckDefault' label='Remember me' />
              <a href="!#">Forgot password?</a>
            </div>
            <p>
        Don't have an account? <Link to="/register">Register here</Link>
      </p>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <MDBBtn className="mb-4 w-100" size="lg" onClick={handleSubmit}>Sign in</MDBBtn>
     
            {/* <div className="divider d-flex align-items-center my-4">
              <p className="text-center fw-bold mx-3 mb-0">OR</p>
            </div>

            <MDBBtn className="mb-4 w-100" size="lg" style={{backgroundColor: '#3b5998'}}>
              <MDBIcon fab icon="facebook-f" className="mx-2"/>
              Continue with Facebook
            </MDBBtn> */}
{/* 
            <MDBBtn className="mb-4 w-100" size="lg" style={{backgroundColor: '#55acee'}}>
              <MDBIcon fab icon="twitter" className="mx-2"/>
              Continue with Twitter
            </MDBBtn> */}
          </MDBCol>
          {/* <p>
        Don't have an account? <Link to="/register">Register here</Link>
      </p> */}
        </MDBRow>

      </MDBCard>
    </MDBContainer>
  );
}

export default Login;
