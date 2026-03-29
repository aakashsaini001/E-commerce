import React from 'react'
import { motion } from 'framer-motion'

const LoadingSpinner = ({ text = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <motion.div
        className="w-12 h-12 border-4 border-primary-500/30 border-t-primary-500 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      />
      <p className="mt-4 text-gray-400 text-sm">{text}</p>
    </div>
  )
}

export default LoadingSpinner
