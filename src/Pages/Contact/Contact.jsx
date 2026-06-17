import React, { useRef, useState } from "react";
import GetInTouch from "./Section1";     // GetInTouch.jsx
import VisitTiffinRoom from "./Section2";
import BulkAndCatering from "./Section3"; // BulkAndCatering.jsx

export default function Contact() {
  const [selectedSubject, setSelectedSubject] = useState("");
  const getInTouchRef = useRef(null);

  const handleSelectSubject = (subject) => {
    setSelectedSubject(subject);
    if (getInTouchRef.current) {
      getInTouchRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <>
      
      <div ref={getInTouchRef}>
        <GetInTouch selectedSubject={selectedSubject} />
      </div>

      <VisitTiffinRoom />

      <BulkAndCatering onSelectSubject={handleSelectSubject} />
    </>
  );
}
