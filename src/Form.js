
import React, { useState } from 'react';
function Form(props){
    const [formData, setFormData] = useState(props.initialValues);
    const[submitted, setSubmitted] = useState(false);
    // let changeFormData = (e) => {
    //     setFormData({...formData, [e.target.name]: e.target.value});
    // }
    return(
    <>
    <div className='form-overlay'>
        <form>
            <div className='form-group'>
                <label>Name</label>
                <input type='text' className='form-control' placeholder='Enter your name' value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}></input>
                {
                    submitted && !formData.name && <p className='text-danger'>Name is required</p>
                }
            </div>
            <div className='form-group'>
                <label>Email</label>
                <input type='email' className='form-control' placeholder='Enter your email' value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}></input>
                {
                    submitted && !formData.email && <p className='text-danger'>Email is required</p>
                }
            </div>
                         <button className='btn btn-primary' onClick={(e)=>{
                                e.preventDefault();
                                setSubmitted(true);
                                if(!!formData.name && !!formData.email){
                                    props.addUser(formData);
                                    setSubmitted(false);
                                }
                         }}>Submit</button>
        <button className='btn btn-secondary' onClick={(e)=>{
                e.preventDefault();
                setSubmitted(false);
                props.closeForm();
        }}>Cancel</button>
        </form>
    </div>
   

    </>
    )
}
export default Form;