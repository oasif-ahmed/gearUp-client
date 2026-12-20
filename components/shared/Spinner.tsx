import React from "react";

const Spinner = () => {
  return (
    <div className="flex justify-center items-center" role="status" aria-label="Loading">
      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
    </div>
  );
};

export default Spinner;