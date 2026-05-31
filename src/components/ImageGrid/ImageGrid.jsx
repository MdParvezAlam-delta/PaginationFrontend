import React from 'react'
import ImageCard from './ImageCard'

export default function ImageGrid({ data = [] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
      {data.map((curItem, index) => (
        <ImageCard key={curItem.id ?? index} item={curItem} />
      ))}
    </div>
  )
}
