import {useState} from 'react';
import axios from 'axios';



export default function Home() {
 

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      

      <input
        type="text"
        placeholder="Enter city name"
        className="border border-gray-300 rounded px-4 py-2 w-full max-w-sm mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}
