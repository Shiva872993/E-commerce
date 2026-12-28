import React from 'react'

const Button = ({ text, type = "button", onClick, disabled }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="w-full sm:w-[218px] h-[48px] px-4 border border-black/10 rounded-full text-[14px] font-medium hover:bg-black hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {text}
    </button>
  )
}

export default Button