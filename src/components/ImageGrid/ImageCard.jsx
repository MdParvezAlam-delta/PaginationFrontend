import React from 'react'

export default function ImageCard({ item }) {
  return (
    <img
      src={item.download_url}
      alt={item.author || 'image'}
      className="w-full h-60 object-cover rounded-lg shadow-lg hover:scale-105 transition-transform"
    />
  )
}
