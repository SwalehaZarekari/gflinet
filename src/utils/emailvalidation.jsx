import React from 'react'

const emailvalidation = (email,Password,name) => {
   
    const validEmail=/^([a-zA-Z0-9._%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})$/.test(email)
    const valiPasswrd= /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/.test(Password)
    const validName="[a-z]"

    if(!validEmail) return "Email is not valid";
    if (!valiPasswrd) return "Password is not Valid";
    if(!validName)return "Please write proper name";





    

}

export default emailvalidation