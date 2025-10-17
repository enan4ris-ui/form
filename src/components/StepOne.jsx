import { useEffect, useState } from "react";
import PineconeLogoIcon from "../icons/PineconeLogoIcon";

export const StepOne = (props) => {
  const { handleStepForward, step } = props;

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [userName, setUserName] = useState("");
  const [firstError, setFirstError] = useState("");
  const [lastError, setLastError] = useState("");
  const [userError, setUserError] = useState("");
  const [inputValue, setInputValue] = useState("");

  const nameRegex = /^[a-zA-Z]+$/;
  const myTextStyle = {
    fontFamily: "Inter",
    fontWeight: 600,
    fontSize: "14px",
    fontStyle: "normal",
    verticalAlign: "baseline",
    color: "#595959",
  };

  const lightGrayStyle = {
    fontFamily: "Inter",
    fontWeight: 400,
    verticalAlign: "baseline",
    color: "text-gray-200",
    fontSize: "18px",
    textColor: "#8E8E8E",
  };
  const joinUsTypo = {
    fontFamily: "Inter",
    fontWeight: "600",
    fontSize: "26px",
    verticalAlign: "baseline",
    color: "text-black-300",
  };

  const handleFirst = (value) => {
    const errors = {};
    if (!nameRegex.test(value) || value.length === 0) {
      errors.firstName =
        "First name cannot contain special characters or  numbers.";
    }
    return errors;
  };
  const handleLast = (value) => {
    if (!nameRegex.test(value) || value.length === 0) {
      setLastError("Last name cannot contain special characters or numbers.");
    } else {
      setLastError("");
    }
  };
  const handleUser = (value) => {
    if (!nameRegex.test(value) || value.length === 0) {
      setUserError("Username can only contain letters.");
    } else {
      setUserError("");
    }
  };
  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };
  const handleFirstStepSubmitButton = () => {
    const firstNameError = handleFirst(firstName);
    if (Object.values(firstNameError).length > 0) {
      setFirstError(firstNameError.firstName);
    } else {
      setFirstError("");
    }
  };
  const isContinueValid = () => {
    if (
      firstError === "" &&
      firstName &&
      lastError === "" &&
      lastName &&
      userError === "" &&
      userName
    ) {
      return true;
    }
  };

  return (
    <>
      <div className="flex flex-col justify-between items-center w-[480px] h-[655px] bg-white p-8 box-border">
        <div className="flex flex-col gap-1 justify-center">
          <PineconeLogoIcon />
          <h1 style={joinUsTypo}> Join Us!</h1>
          <h2 className="text-gray-500 font-light" style={lightGrayStyle}>
            Please provide all current information accurately.
          </h2>
          <div className="flex flex-col gap-1">
            <div className="flex">
              <p style={myTextStyle}>First name</p>
              <p className="text-red-600">*</p>
            </div>
            <input
              className="w- [416px] h-[44px] border-gray-400 hover:border-blue-400 border-1"
              placeholder="Your first name"
              type="text"
              value={firstName}
              name="firstName"
              onChange={handleInputChange}
            />
            {firstError && <div className="text-red-600">{firstError}</div>}

            <div className="flex">
              <p style={myTextStyle}>Last name</p>
              <p className="text-red-600">*</p>
            </div>
            <input
              className="w- [416px] h-[44px] border-gray-400 hover:border-blue-400 border-1"
              placeholder="Your last name"
              type="text"
              value={lastName}
              name="lastName"
              onChange={(e) => {
                setLastName(e.target.value);
              }}
            />
            {lastError && <div className="text-red-600">{lastError}</div>}

            <div className="flex">
              <p style={myTextStyle}>Username</p>
              <p className="text-red-600">*</p>
            </div>
            <input
              className="w-[416px] h-[44px] border-gray-400 hover:border-blue-400 border-1"
              placeholder="Your username"
              type="text"
              value={userName}
              name="userName"
              onChange={(e) => {
                setUserName(e.target.value), handleUser(e.target.value);
              }}
            />
            {userError && <div className="text-red-600">{userError}</div>}
          </div>
        </div>
        <div className="backgroundColor:'black">
          <button
            onClick={handleFirstStepSubmitButton}
            className="w-[416px] disabled:bg-gray-50"
          >
            Continue {step} /3
          </button>
        </div>{" "}
      </div>
    </>
  );
};
