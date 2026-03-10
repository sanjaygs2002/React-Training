import React from 'react'

const basic = () => {

  const user = {
  name: 'Hedy Lamarr',
  imageUrl: 'https://i.imgur.com/yXOvdOSs.jpg',
  imageSize: 90,
};
  const name="Sanjay";
  return (
    <>
    <h1>{user.name}</h1>
    <img src={user.imageUrl} alt="Photos" style={{width:user.imageSize,height:user.imageSize}}/>
    <p>{name}Starting React</p>
    </>
  )
}

export default basic