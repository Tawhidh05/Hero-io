import React from 'react';

const AppsCard = ({ name,image,rating,downloads }) => { 
//   console.log('App:', name, description);
const formatNumber = (num) => {
  if (num >= 1_000_000) {
    const result = num / 1_000_000;
    return (result % 1 === 0 ? result : result.toFixed(1)) + 'M';
  }
  if (num >= 1_000) {
    const result = num / 1_000;
    return (result % 1 === 0 ? result : result.toFixed(1)) + 'K';
  }
  return num.toString();
};
  return (
    <div className="card bg-white w-72 shadow-sm text-black">
  <figure>
    <img
      src={image}
      className='p-12 rounded-3xl'/>
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      {name}
    </h2>
    <div className='card-actions justify-between'>
    <div className="badge badge-outline badge-success">
        <img src="/icon-downloads.png" className='w-3 h-3' />{formatNumber(downloads)}
      </div>
      <div className="badge badge-warning">
        <img src="/icon-ratings.png" className='w-3 h-3' />
        {rating}
        </div>
    </div>
  </div>
</div>
  );
};

export default AppsCard;