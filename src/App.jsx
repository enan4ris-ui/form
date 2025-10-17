import { useState } from "react";
import "./App.css";
import { StepOne } from "./components/StepOne.jsx";
import "./components/Page2.jsx";
import "./components/Page3.jsx";
export default function App() {
  const [step, setStep] = useState(1);

  const handleStepForward = () => {
    setStep(step + 1);
  };

  const handleStepBackward = () => {
    setStep(step - 1);
  };
  function App() {
    return <div className={style.class}></div>;
  }
  return (
    <>
      <div className="bg-gray-50 flex justify-center items-center h-screen w-full object-cover rounded-xl">
        {step === 1 && (
          <StepOne handleStepForward={handleStepForward} step={step} />
        )}

        {step === 2 && (
          <Page2
            handleStepForward={handleStepForward}
            step={step}
            handleStepBackward={handleStepBackward}
          />
        )}
        {step === 3 && (
          <Page3
            handleStepForward={handleStepForward}
            step={step}
            handleStepBackward={handleStepBackward}
          />
        )}

        {step === 4 && <Page4 />}
      </div>{" "}
    </>
  );
}
