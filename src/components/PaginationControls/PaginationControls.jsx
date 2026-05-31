import React from 'react'

export default function PaginationControls({ pageNo, setPageNo, handlePrev, handleNext }) {
  const nextButtons = Array.from({ length: 4 }, (_, index) => pageNo + index)
  const preButtons = Array.from({ length: 3 }, (_, index) => pageNo - 1 - index)
    .filter((value) => value > 0)
    .reverse()
  const mergeArr = [...preButtons, ...nextButtons]

  return (
    <div className="buttons flex justify-center mt-6 gap-2">
      <button
        onClick={handlePrev}
        disabled={pageNo === 1}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        Previous
      </button>

      {mergeArr.map((curValue) => (
        <button
          key={curValue}
          onClick={() => setPageNo(curValue)}
          className={`px-4 py-2 rounded-lg transition-colors cursor-pointer ${
            curValue === pageNo
              ? 'bg-blue-700 text-white scale-110 font-bold shadow-lg ring-2 ring-blue-400'
              : 'bg-blue-600 text-white hover:bg-blue-800'
          }`}
        >
          {curValue}
        </button>
      ))}

      <button
        onClick={handleNext}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
      >
        Next
      </button>
    </div>
  )
}
