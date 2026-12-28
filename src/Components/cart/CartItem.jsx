import React from 'react';
import { FaTrash } from 'react-icons/fa';

const CartItem = ({ item, onIncrease, onDecrease, onRemove }) => (
  <article className="flex gap-3 border-b border-gray-100 py-4 last:border-0 sm:gap-5">
    <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-[#F0EEED] sm:h-28 sm:w-28">
      <img src={item.image} alt={item.name} className="h-full w-full object-contain p-2" />
    </div>
    <div className="flex min-w-0 flex-1 flex-col justify-between">
      <div className="flex justify-between gap-2">
        <div><h3 className="font-bold">{item.name}</h3><p className="mt-1 text-xs text-gray-500">Size: {item.selectedSize || 'Large'} · Color: {item.selectedColor || 'Olive'}</p></div>
        <button onClick={onRemove} aria-label={`Remove ${item.name}`} className="h-fit text-red-500"><FaTrash /></button>
      </div>
      <div className="flex items-center justify-between gap-2">
        <strong>${item.price * item.quantity}</strong>
        <div className="flex items-center gap-4 rounded-full bg-[#F0F0F0] px-4 py-2"><button onClick={onDecrease} aria-label="Decrease quantity">−</button><span>{item.quantity}</span><button onClick={onIncrease} aria-label="Increase quantity">+</button></div>
      </div>
    </div>
  </article>
);
export default CartItem;
