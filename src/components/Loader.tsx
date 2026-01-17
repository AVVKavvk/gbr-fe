import React from "react";

interface LoaderProps {
  size?: "sm" | "md" | "lg";
  text?: string;
  fullScreen?: boolean;
}

const Loader: React.FC<LoaderProps> = ({
  size = "md",
  text = "Loading...",
  fullScreen = false,
}) => {
  const sizeClasses = {
    sm: "w-6 h-6 border-2",
    md: "w-10 h-10 border-3",
    lg: "w-16 h-16 border-4",
  };

  const textSizeClasses = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
  };

  const spinner = (
    <div className="flex flex-col items-center justify-center gap-3">
      <div
        className={`${sizeClasses[size]} border-gray-300 border-t-blue-600 rounded-full animate-spin`}
        role="status"
        aria-label="Loading"
      />
      {text && (
        <p className={`${textSizeClasses[size]} text-gray-600 font-medium`}>
          {text}
        </p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-white bg-opacity-90 flex items-center justify-center z-50">
        {spinner}
      </div>
    );
  }

  return spinner;
};

export default Loader;

// // Demo component
// export default function App() {
//   const [loading, setLoading] = React.useState(false);
//   const [fullScreen, setFullScreen] = React.useState(false);

//   return (
//     <div className="min-h-screen bg-gray-50 p-8">
//       <div className="max-w-4xl mx-auto space-y-8">
//         <div className="bg-white rounded-lg shadow-sm p-6">
//           <h1 className="text-2xl font-bold text-gray-900 mb-6">
//             Loader Component Demo
//           </h1>

//           <div className="space-y-8">
//             <div>
//               <h2 className="text-lg font-semibold text-gray-700 mb-4">
//                 Sizes
//               </h2>
//               <div className="flex items-center gap-8">
//                 <div className="text-center">
//                   <Loader size="sm" text="Small" />
//                 </div>
//                 <div className="text-center">
//                   <Loader size="md" text="Medium" />
//                 </div>
//                 <div className="text-center">
//                   <Loader size="lg" text="Large" />
//                 </div>
//               </div>
//             </div>

//             <div>
//               <h2 className="text-lg font-semibold text-gray-700 mb-4">
//                 Without Text
//               </h2>
//               <Loader text="" />
//             </div>

//             <div>
//               <h2 className="text-lg font-semibold text-gray-700 mb-4">
//                 Custom Text
//               </h2>
//               <Loader text="Please wait..." />
//             </div>

//             <div>
//               <h2 className="text-lg font-semibold text-gray-700 mb-4">
//                 Full Screen Loader
//               </h2>
//               <button
//                 onClick={() => {
//                   setFullScreen(true);
//                   setTimeout(() => setFullScreen(false), 3000);
//                 }}
//                 className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
//               >
//                 Show Full Screen Loader (3s)
//               </button>
//             </div>

//             <div>
//               <h2 className="text-lg font-semibold text-gray-700 mb-4">
//                 In Context Example
//               </h2>
//               <div className="border border-gray-200 rounded-lg p-6">
//                 <button
//                   onClick={() => {
//                     setLoading(true);
//                     setTimeout(() => setLoading(false), 2000);
//                   }}
//                   className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors mb-4"
//                 >
//                   Load Data
//                 </button>

//                 {loading ? (
//                   <div className="py-8">
//                     <Loader text="Fetching data..." />
//                   </div>
//                 ) : (
//                   <div className="text-gray-700">
//                     <p className="font-medium">Data loaded successfully!</p>
//                     <p className="text-sm text-gray-500 mt-1">
//                       Click the button to see the loader again.
//                     </p>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {fullScreen && <Loader fullScreen text="Loading..." />}
//     </div>
//   );
// }
