import React, { Component, useState } from 'react'
import Interests from './Interests'
import Profile from './Profile'
import Settings from './Settings'

const MainTab = () => {


  const [errors,setErrors] = useState({})

  const [data,setData] = useState({
    name : "Venukumar",
    email : "venu@gmail.com",
    age : "22",
    interests : ["coding","javascript","react"],
    theme : "dark"
   })


  const [activeTab,setActiveTab] = useState(0)
 
  const tab = [{
    name: "Profile",
    Component: Profile,
    validate:()=>{

      const err = {}

      if(!data.name || data.name.length < 2){
        err.name ="Name is not valid"
      }
      if(!data.email || data.email.length < 2){
        err.email ="Name is not valid"
      }
      if(!data.age || data.age < 18){
        err.age ="Age is not valid"
      }

      setErrors(err);

      return err.name || err.age || err.email ? false : true;

    }
  }, {
    name: "Interests",
    Component: Interests,
    validate : ()=>{
      const err = {}

      if(data.interests.length<1){
        err.interests = "Select atleast 1 interest"
      }

      setErrors(err)

      return err.interests ? false : true
    }
  }, {
    name: "Settings",
    Component: Settings,
    validate:()=>{
      return true;
    }
  }
  ]

  const ActiveTabComponent = tab[activeTab].Component;


  const handlePrevClick = ()=>{
    if(tab[activeTab].validate()){
       setActiveTab((prev)=> prev - 1)
    }
   

  }

  const handleNextClick = ()=>{
    if(tab[activeTab].validate()){
 setActiveTab((prev)=> prev + 1)
    }
  }

  const handleSubmitClick=()=>{
 console.log(data)
  }

  return (

    <div className='container'>

      <div className='heading-container'>

        {tab.map((item, index) => (
          <button key={index} className="heading" onClick={()=>setActiveTab(index)}>
            {item.name}
          </button>
        ))}

      </div>

      <div className='tab-body'>
        <ActiveTabComponent  data={data} setData={setData} errors = {errors}/>

      </div>

       <div className='buttons'>
         {activeTab > 0 && <button type='submit' onClick={handlePrevClick}> prev </button>}

          {activeTab === tab.length-1 && <button type='submit' onClick={handleSubmitClick}> Submit </button>}
         
          {activeTab < tab.length-1 && <button type='submit' onClick={handleNextClick}> Next </button>}
        </div>

    </div>
  )
}

export default MainTab