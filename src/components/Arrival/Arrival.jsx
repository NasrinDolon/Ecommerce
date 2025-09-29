import React from 'react'
import Container from '../Layout/Container'
import arrival1 from '../../assets/arrival1.png'
import arrival2 from '../../assets/arrival2.png'
import arrival3 from '../../assets/arrival3.png'
import arrival4 from '../../assets/arrival4.png'

const Arrival = () => {
  return (
    <Container>
      <div className="mt-[42px] mb-[182px] flex justify-between">
       
        <div className="w-[49%]">
          <img src={arrival1} alt="Arrival 1" className="w-full" />
        </div>

     
        <div className="w-[49%] flex flex-col justify-between">
        
          <img src={arrival2} alt="Arrival 2" className="w-full mb-2" />

        
          <div className="flex justify-between">
            <img src={arrival3} alt="Arrival 3" className="w-[49%]" />
            <img src={arrival4} alt="Arrival 4" className="w-[49%]" />
          </div>
        </div>
      </div>
    </Container>
  )
}

export default Arrival