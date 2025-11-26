import { useContext } from "react";
import { SubjectContext } from "./Contextdata";

export default function Subject() {
  const subject = useContext(SubjectContext);
  return (
    <div style={{ padding: "20px", backgroundColor: "lavender" }}>
      <h1>Subject is:{subject}</h1>
    </div>
  );
}
