import React from 'react';

function Register() {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-4 p-4 shadow rounded bg-light">
          <h2 className="text-center mb-4">Register</h2>
          
          <div className="mb-3">
            <input type="text" className="form-control"placeholder="Enter your name"
            />
          </div>

          <div className="mb-3">
            <input type="password" className="form-control" placeholder="Enter your password" />
          </div>

          <button className="btn  to-blue-700">Confirm</button>
        </div>
      </div>
    </div>
  );
}

export default Register;
