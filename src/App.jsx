import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incremetbyamount } from './redux/features/counterSlice'

// const App = () => {
// const [num, setNum] = useState('')

//  const dispatch = useDispatch()
//  const count = useSelector((state)=>state.counter.value)
//   return (
//     <div className='text-center justify-center mt-50 '>
//       <h1 className='text-4xl'>{count}</h1>
//       <button className='bg-blue-700 rounded-2xl px-4 py-2' onClick={()=>{
//         dispatch(increment())
//       }}>increse</button>
//       <button className='bg-blue-700 rounded-2xl px-4 py-2 m-5 '  onClick={()=>{

//         if (count>0) {
        
//           dispatch(decrement())
//         }
//       }}>decrease</button>

// <input  className='text-white outline-none' placeholder='enter num' type="number"   value={num} onChange={(e)=>{

// setNum(e.target.value)
// }} />

//       <button className='bg-blue-700 rounded-2xl px-4 py-2  '  onClick={()=>{
//          dispatch(incremetbyamount(Number(num)))
//       }}>  increse by amount</button>
//     </div>
//   )
// }

// export default App




const App = () => {
  const [num, setNum] = useState('')

  const dispatch = useDispatch()
  const count = useSelector((state) => state.counter.value)

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-purple-950 px-4">

      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl text-center">

        <h2 className="text-2xl font-bold text-white mb-6">
          Redux Counter
        </h2>

        {/* Counter */}
        <h1 className="text-6xl font-extrabold text-white mb-8">
          {count}
        </h1>

        {/* Increment & Decrement */}
        <div className="flex gap-4 justify-center mb-7">

          <button
            className="flex-1 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-semibold py-3 rounded-xl shadow-lg transition-all duration-200"
            onClick={() => dispatch(increment())}
          >
            + Increase
          </button>

          <button
            className="flex-1 bg-red-500 hover:bg-red-600 active:scale-95 text-white font-semibold py-3 rounded-xl shadow-lg transition-all duration-200 disabled:opacity-50"
            onClick={() => {
              if (count > 0) {
                dispatch(decrement())
              }
            }}
            disabled={count <= 0}
          >
            - Decrease
          </button>

        </div>

        {/* Input */}
        <input
          className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-300 outline-none rounded-xl px-4 py-3 mb-4 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30 transition-all"
          placeholder="Enter amount..."
          type="number"
          value={num}
          onChange={(e) => setNum(e.target.value)}
        />

        {/* Increment By Amount */}
        <button
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 active:scale-95 text-white font-bold py-3 rounded-xl shadow-lg transition-all duration-200"
          onClick={() => dispatch(incremetbyamount(Number(num)))}
        >
          Increase By Amount
        </button>

      </div>
    </div>
  )
}

export default App