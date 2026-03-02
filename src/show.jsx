import { useState } from "react";



function Show() {
    const[value, setValue]=useState({

        firstname:"",
        email:"",
        phone:"",
        age:"",
        gender:"",
        resume:"",
        url:"",
        about:""
    })
    const handleChange=(e)=>{
        setValue({...value, [e.target.name]: e.target.value})
    }
    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log(value);
    }
    const handleReset=()=>{
        setValue({
            firstname:"",
            email:"",
            phone:"",
            age:"",
            resume:"",
            url:"",
            about:""
        })
    }
return (
    <>
    <div className="container">
<div className="header">
    <h1> SCHEDULE AN APPOINTMENT</h1>
</div>
<form onSubmit={handleSubmit}>
<label htmlFor="firstname">First Name:</label>
<input type="text" placeholder="Your name" name="firstname"
onChange={(e) => handleChange(e)} required value={value.firstname}/>

<label htmlFor="email">Email:</label>
<input type="email" placeholder="Your email" name="email" required
onChange={(e) => handleChange(e)} value={value.email}/>

<label htmlFor="phone number">Phone Number:</label>
<input type="tel" placeholder="Your phone number" name="phone" required
onChange={(e) => handleChange(e)} value={value.phone}/>

<label htmlFor="age">Age:</label>
<input type="number" placeholder="Your age" name="age"
onChange={(e) => handleChange(e)} value={value.age}/>

<label htmlFor="gender">Gender:</label>
<input type="radio" name="gender" value="male"
onChange={(e) => handleChange(e)} checked={value.gender === "male"}/> Male
<input type="radio" name="gender" value="female"
onChange={(e) => handleChange(e)}checked={value.gender === "female"}/>Female

<label htmlFor="record">Previous hospital record:</label>
<input type="file" placeholder="You can upload your previous hospital record" name="record"
onChange={(e) => handleChange(e)}/>

<label htmlFor="url">URL:</label>
<input type="text" placeholder="image of any symptoms if available" name="url"
onChange={(e) => handleChange(e)} value={value.url}/>
<label htmlFor="About">Description of problem:</label>
<textarea type="text" name="about" rows="10" cols="40" placeholder="Your bio"
onChange={(e) => handleChange(e)} value={value.about}/>
<div className="btn">
<button type="button" onClick={handleReset}>Reset</button>
<button type="submit">Submit</button>
</div>
</form>
</div>
    </>
    )
}

export default Show;