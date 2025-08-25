"use client"
import { Button } from '@/components/ui/button';
import { Send } from 'lucide-react';
import React from 'react'

function Chatbox() {

    const onSend = () => {

    }

  return (
    <div className='h-[85vh] flex flex-col'>
        {/* Display Messages */}
        <section className='flex-1 overflow-y-auto p-4'>
            <div className='flex justify-end mt-2'>
                <div className='max-w-lg bg-primary text-white px-4 py-2 rounded-lg'>
                    User Message
                </div>
            </div>
            <div className='flex justify-start mt-2'>
                <div className='max-w-lg bg-gray-100 text-black px-4 py-2 rounded-lg'>
                    AI agent message
                </div>
            </div>
        </section>
        {/* User Input */}
        <section>
            <div className='border rounded-2xl p-4 shadow relative'>
              <textarea placeholder='Create a Trip for Kolkata to London' 
                className='w-full h-28 bg-transparent border-none focus-visible:ring-0 shadow-none resize-none outline-none'
              />
              <Button size={'icon'} className='absolute bottom-6 right-6' onClick={() => onSend()}>
                <Send className='h-4 w-4'/>
              </Button>
            </div>
        </section>
        
    </div>
  )
}

export default Chatbox;