import React from "react";

function Subheader({ currentYear, bookCount }) {
  return (
    <div className="container content-title">
      <h2>
        {bookCount} book{bookCount == 1 ? "" : "s"} read in {currentYear}
      </h2>
    </div>
  );
}

export default Subheader;
