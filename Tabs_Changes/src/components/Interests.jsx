import React from 'react'

const Interests = ({data,setData,errors}) => {

  const {interests} = data;


  // const handleChange = (e)=>{
  //   setData(prevState =>({
  //     ...prevState,
  //     interests : e.target.name
  //   }))
  // }

  const handleChange = (e)=>{
    setData(prevState=>({
      ...prevState,
      interests:e.target.checked ? 
      [...prevState.interests,e.target.name] : prevState.interests.filter((i)=> i !== e.target.name)
    }))
  }
  console.log(interests)

  return (
    <div>
      <div>
        <label> 
          <input type="checkbox"
          name ="coding"
          onChange={handleChange}
          checked={interests.includes("coding")} /> Coding
        </label>


      </div>

      <div>
        <label> 
          <input type="checkbox"
          name ="music"
          onChange={handleChange}
          checked={interests.includes("music")} /> Music
        </label>



      </div>

      <div>
        <label> 
          <input type="checkbox"
          name ="javascript"
          onChange={handleChange}
          checked={interests.includes("javascript")} /> Javascript
        </label>



      </div>

      {errors.interests && <span className='error'>{errors.interests} </span>}
    </div>
  )
}

export default Interests