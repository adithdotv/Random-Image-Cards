import React from 'react';

const BlastEffect = ({ x, y }) => {
  const style = {
    left: `${x - 50}px`,
    top: `${y - 50}px`
  };

  return <div className="blast" style={style}></div>;
};

export default BlastEffect;