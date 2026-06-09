import Link from 'next/link'
import React from 'react'

function HomePage() {
  return (
    <div className='text-center text-5xl'>
        <Link href={"/study/ssc-math"} > SSC Math</Link>
    </div>
  )
}

export default HomePage