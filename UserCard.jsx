import React from 'react';



const UserCard = ({ name, age, bio }) => {

  const cardStyle = {

    border: '1px solid #ccc',

    borderRadius: '12px',

    padding: '16px',

    margin: '10px',

    width: '250px',

    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',

    backgroundColor: '#f9f9f9',

    fontFamily: 'Arial, sans-serif'

  };



  const nameStyle = {

    fontSize: '1.5rem',

    color: '#333',

    marginBottom: '8px'

  };



  const ageStyle = {

    color: '#777',

    marginBottom: '8px'

  };



  const bioStyle = {

    fontSize: '1rem',

    color: '#555'

  };



  return (

    <div style={cardStyle}>

      <h2 style={nameStyle}>{name}</h2>

      <p style={ageStyle}>Age: {age}</p>

      <p style={bioStyle}>{bio}</p>

    </div>

  );

};



export default UserCard;