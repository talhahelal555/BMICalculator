import React,{useRef} from "react";
import {useForm} from 'react-hook-form';

function RegistrationForm(){
    const {register,handleSubmit,formState:{ errors}} =useForm();
    const firstNameRef=useRef();
    const onSubmit=(data) =>console.log('Form Data:',data);
    return(
        <div>
            <h2>RegistrationForm</h2>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label>first Name</label>
                    <input 
                    {...register('firstName',{required:'First Name is required'})}
                    ref={firstNameRef}
                    />
                    {errors.firstName && <span>{errors.firstName.message}</span>}
                </div>
                <div>
                    <label>Email</label>
                    <input 
                    {...register('email',{required:'Email Name is required',
                        pattern:{value :/^\S+@\S+$/i,message:"Inavalid Email address"}
                    })} />
                    {errors.email && <span>{errors.firstName.message}</span>}
                </div>
                <button type="submit">Register</button>
            </form>
            <button onClick={()=>firstNameRef.current.focus()}>Focus First Name</button>
        </div>
    );
}
export default RegistrationForm;