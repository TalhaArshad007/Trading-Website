import React from 'react';

const Heading = ({ text, heading }) => {
  return (
    <div className="text-center mb-6">
      <h2 className="text-2xl md:text-4xl font-bold text-white">
        {text}{" "}
        <span className="text-yellow-400">
          {heading}
        </span>
      </h2>
    </div>
  );
};

export default Heading;
