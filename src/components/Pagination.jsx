import React from 'react';
export default function Pagination({current,total,onChange}){
  const pages = [];
  for(let i=1;i<=total;i++) pages.push(i);
  return (
    <div className="pagination">
      {pages.map(p=> <button key={p} onClick={()=>onChange(p)} className={p===current? 'active':''}>{p}</button>)}
    </div>
  );
}
