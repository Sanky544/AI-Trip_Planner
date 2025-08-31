import { suggestions } from '@/app/_components/Hero'
import React from 'react'

function EmptyBoxState({onSelectOption}:any) {
  return (
    <div mt-7>
        <h2 className='font-bold text-xl text-center'>Start Planning Your <strong className='text-primary'>Next Trip</strong> Using Wanderlust AI!</h2>
        <p className='text-gray-500 text-center mt-2 mb-5'>Let our smart assistant do the hard work while you relax and enjoy.</p>

        <div className='flex flex-col gap-5 mt-7 '>
                    {suggestions.map((suggestion, index) => (
                      <div key={index}
                       onClick={() => onSelectOption(suggestion.title)}
                       className='group flex items-center text-gray-600 gap-2 border rounded-xl p-3 cursor-pointer hover:border-primary hover:text-gray-950 transition-all hover:font-bold'>
                        {suggestion.icon}
                        <h2 className='text-lg '>{suggestion.title}</h2>
                      </div>
                    ))}
                  </div>
    </div>
  )
}

export default EmptyBoxState