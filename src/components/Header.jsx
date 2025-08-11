import React from 'react'

const Header = () => {
  const today = new Date().toLocaleDateString('en-GB')

  return (
    <>
      <h1>Basic React — Component & Hooks</h1>
      <p>Tanggal: {today}</p>
    </>
  )
}

export default Header