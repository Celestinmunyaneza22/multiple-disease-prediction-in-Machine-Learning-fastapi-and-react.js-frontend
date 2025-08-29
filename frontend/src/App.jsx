//.............PART1--------------
// import React, { useState } from "react";

// export default function App() {
//   // Example symptoms list (replace with your actual dataset columns)
//   const symptomsList = [
//     "Fever",
//     "Headache",
//     "Cough",
//     "Vomiting",
//     "Weakness"
//   ];

//   const [symptoms, setSymptoms] = useState({});
//   const [prediction, setPrediction] = useState(null);

//   // Handle symptom checkbox toggle
//   const handleCheckbox = (symptom) => {
//     setSymptoms((prev) => ({
//       ...prev,
//       [symptom]: prev[symptom] ? 0 : 1
//     }));
//   };

//   // Submit symptoms to FastAPI backend
//   const handleSubmit = async () => {
//     try {
//       const response = await fetch("http://127.0.0.1:8000/predict", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ symptoms })
//       });

//       const data = await response.json();
//       setPrediction(data.predicted_disease);
//     } catch (error) {
//       console.error("Error fetching prediction:", error);
//     }
//   };

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
//       <h1 className="text-3xl font-bold mb-4">Disease Prediction System</h1>

//       <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-md">
//         <h2 className="text-xl font-semibold mb-3">Select Symptoms</h2>
//         <div className="grid grid-cols-2 gap-2">
//           {symptomsList.map((symptom) => (
//             <label key={symptom} className="flex items-center space-x-2">
//               <input
//                 type="checkbox"
//                 checked={symptoms[symptom] === 1 || false}
//                 onChange={() => handleCheckbox(symptom)}
//               />
//               <span>{symptom}</span>
//             </label>
//           ))}
//         </div>

//         <button
//           onClick={handleSubmit}
//           className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
//         >
//           Predict Disease
//         </button>

//         {prediction && (
//           <div className="mt-4 p-3 bg-green-100 text-green-800 rounded-lg">
//             <strong>Predicted Disease:</strong> {prediction}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

//................PART2................
// import React, { useState, useEffect } from "react";

// export default function App() {
//   const [symptomsList, setSymptomsList] = useState([]);
//   const [symptoms, setSymptoms] = useState({});
//   const [prediction, setPrediction] = useState(null);

//   // Fetch symptoms from backend on component mount
//   useEffect(() => {
//     const fetchSymptoms = async () => {
//       try {
//         const response = await fetch("http://127.0.0.1:8000/symptoms");
//         const data = await response.json();
//         setSymptomsList(data.symptoms);
//       } catch (error) {
//         console.error("Error fetching symptoms:", error);
//       }
//     };
//     fetchSymptoms();
//   }, []);

//   // Handle checkbox toggle
//   const handleCheckbox = (symptom) => {
//     setSymptoms((prev) => ({
//       ...prev,
//       [symptom]: prev[symptom] ? 0 : 1
//     }));
//   };

//   // Submit symptoms for prediction
//   const handleSubmit = async () => {
//     try {
//       const response = await fetch("http://127.0.0.1:8000/predict", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ symptoms })
//       });

//       const data = await response.json();
//       setPrediction(data.predicted_disease);
//     } catch (error) {
//       console.error("Error fetching prediction:", error);
//     }
//   };

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
//       <h1 className="text-3xl font-bold mb-4">Disease Prediction System</h1>

//       <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-md">
//         <h2 className="text-xl font-semibold mb-3">Select Symptoms</h2>

//         {symptomsList.length === 0 ? (
//           <p>Loading symptoms...</p>
//         ) : (
//           <div className="grid grid-cols-2 gap-2">
//             {symptomsList.map((symptom) => (
//               <label key={symptom} className="flex items-center space-x-2">
//                 <input
//                   type="checkbox"
//                   checked={symptoms[symptom] === 1 || false}
//                   onChange={() => handleCheckbox(symptom)}
//                 />
//                 <span>{symptom}</span>
//               </label>
//             ))}
//           </div>
//         )}

//         <button
//           onClick={handleSubmit}
//           className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
//         >
//           Predict Disease
//         </button>

//         {prediction && (
//           <div className="mt-4 p-3 bg-green-100 text-green-800 rounded-lg">
//             <strong>Predicted Disease:</strong> {prediction}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

//..................PART3....................
import React, { useState, useEffect } from "react";

export default function App() {
  const [symptomsList, setSymptomsList] = useState([]);
  const [symptoms, setSymptoms] = useState({});
  const [prediction, setPrediction] = useState(null);
  const [advice, setAdvice] = useState(null);

  // Fetch symptoms from backend
  useEffect(() => {
    const fetchSymptoms = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/symptoms");
        const data = await response.json();
        setSymptomsList(data.symptoms);
      } catch (error) {
        console.error("Error fetching symptoms:", error);
      }
    };
    fetchSymptoms();
  }, []);

  const handleCheckbox = (symptom) => {
    setSymptoms((prev) => ({
      ...prev,
      [symptom]: prev[symptom] ? 0 : 1
    }));
  };

const handleSubmit = async () => {
  // Filter out empty symptom values
  const selectedSymptoms = Object.values(symptoms).filter(Boolean);

  try {
    const response = await fetch("http://127.0.0.1:8000/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ symptoms: selectedSymptoms })
    });

    const data = await response.json();
    setPrediction(data.predicted_disease);
    setAdvice(data.advice);
  } catch (error) {
    console.error("Error fetching prediction:", error);
  }
};

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat p-6"
      style={{ backgroundImage: "url('/typhoid.JPG')" }}
    >
      <div className="bg-white bg-opacity-90 rounded-lg shadow-lg p-6 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-4 text-center">Multiple Disease Prediction System</h1>
          {/* Foreground Image */}
<div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8 bg-white bg-opacity-90 p-6 rounded-lg shadow-md max-w-5xl mx-auto">
  {/* Image on the Left */}
  <img
    src="/covid.JPG"
    alt="Disease Illustration"
    className="w-full max-w-sm h-auto object-contain rounded shadow-md"
  />

  {/* Text on the Right */}
  <div className="flex-1">
    <h2 className="text-2xl font-bold text-blue-800 mb-2">How the System Works</h2>
    <p className="text-gray-700 mb-2">
      This system helps you identify possible diseases based on selected symptoms. It uses machine
      learning models trained on medical data to predict conditions like Malaria, COVID-19,
      Typhoid, and more.
    </p>
    <p className="text-gray-700">
      Simply choose up to 10 symptoms from the list, and click <strong>Predict Disease</strong> to
      get an initial diagnosis and advice.
    </p>
  </div>
</div>
        {/* Disease Info Section */}
        <div className="mb-6 bg-blue-50 p-4 rounded">
          <h2 className="text-xl font-semibold text-blue-800">Stay Informed</h2>
          <p className="text-blue-700">
            Diseases like Malaria, Typhoid, and COVID-19 can be predicted early by recognizing common symptoms.
            Use the system below to check your symptoms and get initial advice.
          </p>
        </div>

<div className="bg-white shadow-md rounded-lg p-6 w-full max-w-6xl">
<h2 className="text-xl font-semibold mb-3">Select Up to 10 Symptoms</h2>

<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-4">
  {[...Array(10)].map((_, index) => (
    <select
      key={index}
      className="border border-gray-300 p-2 rounded"
      value={symptoms[`symptom${index + 1}`] || ""}
      onChange={(e) =>
        setSymptoms((prev) => ({
          ...prev,
          [`symptom${index + 1}`]: e.target.value
        }))
      }
    >
      <option value="">-- Select Symptom {index + 1} --</option>
      {symptomsList.map((symptom) => (
        <option key={symptom} value={symptom}>
          {symptom}
        </option>
      ))}
    </select>
  ))}
</div>

        <button
          onClick={handleSubmit}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Predict Disease
        </button>

        {prediction && (
          <div className="mt-4 p-3 bg-green-100 text-green-800 rounded-lg">
            <strong>Predicted Disease:</strong> {prediction}
          </div>
        )}

        {advice && (
          <div className="mt-2 p-3 bg-blue-100 text-blue-800 rounded-lg">
            <strong>Advice:</strong> {advice}
          </div>
        )}
      </div>
    </div>
    </div>
  );
}
