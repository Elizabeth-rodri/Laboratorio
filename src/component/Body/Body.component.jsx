import React, {useState} from 'react'
import { db } from '../../bd/db';
import Card from '../Card/Card.component';

import '../../style/index.css'

export default function BodyComponents() {
  return (

  <div className="container-xl mt-5">
        <div className="row mt-5">
        <Card items={db} />
 </div>
 </div>

  )
}

  

