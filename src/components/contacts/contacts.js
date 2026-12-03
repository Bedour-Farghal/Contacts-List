import {useState} from 'react'
import './contacts.css'

const Contacts=()=>{

 const [contact,setContact]= useState([
        {id:1,name:"bedour",phone:"01222222"},
        {id:2,name:"bedour",phone:"01222222"},
        {id:3,name:"Ahmed",phone:"01222222"},
        {id:4,name:"Ahmed",phone:"01222222"}
    ])

    const [name,setName]=useState("")
    const [phone,setPhone]=useState("")

    const handelAddContact=()=>{
        const newcontact={
          id:Date.now(),
          name:name,
          phone:phone
        }

        setContact([...contact, newcontact])
        setName("")
        setPhone("")
    }

    const handelDeleteContact=(id)=>{
      setContact(contact.filter(i=>i.id !==id))
    }


    return(
<>
  <div className="container">
    <h1>Contats List</h1>
    
    <di className="inputs">
        <input onChange={(e)=>setName(e.target.value)} value={name} placeholder='Name'></input>
        <input onChange={(e)=>setPhone(e.target.value)} value={phone} placeholder='Phone'></input>
        <button onClick={handelAddContact}>Add contact</button>

    </di>
    









    <div className='contact-container'>
        {contact.map(contact=>{
            return(
               <div key={contact.id}  className="contacts-details">
                <div className="info">
                    <p className="id">id : {contact.id}</p>
                    <p>name : {contact.name}</p>
                    <p>phone : {contact.phone}</p>
                </div>
                <button onClick={()=>handelDeleteContact(contact.id)}>delete</button>
               </div>
            )
        })}
    </div>
    
  </div>

</>
    )
}

export default Contacts