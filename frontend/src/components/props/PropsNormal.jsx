import React from 'react'
import PropTypes from 'prop-types'
import './PropsNormal.css'
import { useState } from 'react'
import { useEffect } from 'react'
import { useRef } from 'react'
import { useMemo } from 'react'
import { useCallback } from 'react'
import assets1 from '../../assets/Screenshot 2026-11-08 061654.png'
import assets2 from '../../assets/Screenshot 2026-11-08 061654.png'
import assets3 from '../../assets/Screenshot 2026-11-08 061654.png'
const PropsNormal
 = ({name,fname,age,geneder,natinality,coler}) => {
  return (
    <div>
      <h1>the name of hte student is :{name} and the father name osf the student is: {fname}</h1>
      <h2> the age of the student is  this one {age}
     <h3>the gender of the student is this one:{geneder}</h3>
     
     <h3>the nationality of the student is also this one and each student is come from the soththe nanit and nationality of aficcan so each student are the cleaver and the gratests of the word soi evry one support for this types of student ihter ways it is vay sificalt{natinality}</h3>
      </h2>

      <h3>the coler of the student is this one:{coler}</h3>
      <p>the student paragraph</p>
      <img src={assets1} alt="" />
      <h1>the name of hte student is :{name} and the father name osf the student is: {fname}</h1>
      <img src={assets2} alt="" />
      <h1>the name of hte student is :{name} and the father name osf the student is: {fname}</h1>
      <img src={assets3} alt="" />
      

    </div>
  )
}

export default PropsNormal