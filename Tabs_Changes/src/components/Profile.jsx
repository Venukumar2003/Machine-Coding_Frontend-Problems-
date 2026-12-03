import React, { useState } from 'react'

const Profile = ({data,setData,errors}) => {

  const {name, email,age} = data


  // const [formData, setFormData] = useState({
  //   name: "",
  //   email: "",
  //   age: ""
  // })

  // const handleChange = (e) => {
  //   setFormData({
  //     ...formData,
  //     [e.target.name]: e.target.value
  //   })
  // }

  const handleChange = (e,item)=>{
    setData(prevState =>({
      ...prevState,
      [item] : e.target.value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // let data = {
    //   Name: name,
    //   Email: email,
    //   Age: age
    // }

    // console.log(data);

    // setData({
    //   name: "",
    //   email: "",
    //   age: ""
    // })
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>

        <div>
          <label>Name : </label>
          <input type="text"
            name="name"
            value={name}
            onChange={(e)=>handleChange(e, "name")} />

{errors.name && <span className='error'>{errors.name} </span>}

        </div>
        <div>
          <label>Email : </label>
          <input type="email"
            name="email"
            value={email}
            onChange={(e)=>handleChange(e,"email")} />

{errors.email && <span className='error'>{errors.email} </span>}

        </div>
        <div>
          <label>Age : </label>
          <input type="number"
            name="age"
            value={age}
            onChange={(e)=>handleChange(e,"age")} />

{errors.age && <span className='error'>{errors.age} </span>}

        </div>
       


      </form>

    </div>
  )
}

export default Profile