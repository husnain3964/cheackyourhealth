// // import React, { useState } from "react";
// // import "./form.css"; // custom CSS file

// // const Form = () => {
// //   const [selectedFile, setSelectedFile] = useState(null);
// //   const [filePreview, setFilePreview] = useState(null);

// //   const handleFileChange = (e) => {
// //     const file = e.target.files[0];
// //     setSelectedFile(file);

// //     if (file) {
// //       const fileURL = URL.createObjectURL(file);
// //       setFilePreview(fileURL);
// //     }
// //   };

// //   const handleUpload = (e) => {
// //     e.preventDefault();
// //     if (!selectedFile) {
// //       alert("Please select a file first ❌");
// //       return;
// //     }
// //     alert(`File "${selectedFile.name}" ready to upload ✅`);
// //   };

// //   const handleClosePreview = () => {
// //     setSelectedFile(null);
// //     setFilePreview(null);
// //   };

// //   return (
// //     <div className="form-container">
// //       <h2 className="form-title">Upload Your PDF / Report</h2>

// //       <form className="form-upload" onSubmit={handleUpload}>
// //         <input
// //           type="file"
// //           accept="application/pdf"
// //           onChange={handleFileChange}
// //           className="file-input"
// //         />
// //         <button type="submit" className="upload-btn">
// //           Upload
// //         </button>
// //       </form>

// //       {filePreview && (
// //         <div className="pdf-preview-container">
// //           <button onClick={handleClosePreview} className="close-btn">
// //             × Close
// //           </button>
// //           <iframe
// //             src={filePreview}
// //             title="PDF Preview"
// //             className="pdf-iframe"
// //           ></iframe>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default Form;




// import React, { useState } from "react";
// import "./form.css"; // custom CSS file

// const Form = () => {
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [filePreview, setFilePreview] = useState(null);

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     setSelectedFile(file);

//     if (file) {
//       const fileURL = URL.createObjectURL(file);
//       setFilePreview(fileURL);
//     }
//   };

//   const handleUpload = (e) => {
//     e.preventDefault();
//     if (!selectedFile) {
//       alert("Please select a file first ❌");
//       return;
//     }
//     alert(`File "${selectedFile.name}" ready to upload ✅`);
//   };

//   const handleClosePreview = () => {
//     setSelectedFile(null);
//     setFilePreview(null);
//   };

//   return (
//     <div className="form-container">
//       <h2 className="form-title">Upload Your PDF / Report</h2>

//       <form className="form-upload" onSubmit={handleUpload}>
//         <input
//           type="file"
//           accept="application/pdf"
//           onChange={handleFileChange}
//           className="file-input"
//         />
//         <button type="submit" className="upload-btn">
//           Upload
//         </button>
//       </form>

//       {filePreview && (
//         <div className="pdf-preview-container">
//           <button onClick={handleClosePreview} className="close-btn">
//             × Close
//           </button>
//           <iframe
//             src={filePreview}
//             title="PDF Preview"
//             className="pdf-iframe"
//           ></iframe>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Form;



import React, { useState } from "react";
import axios from "axios";
import "./form.css"; // custom CSS file

const Form = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const [loading, setLoading] = useState(false);

  // Handle file selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);

    if (file) {
      const fileURL = URL.createObjectURL(file);
      setFilePreview(fileURL);
    }
  };

  // Upload to backend (which uploads to Cloudinary)
  const handleUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
      alert("Please select a file first ❌");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("userId", localStorage.getItem("userId")); // send userId or token

    try {
      setLoading(true);
      const res = await axios.post(
        "http://localhost:5000/api/reports/upload",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      alert(res.data.message || "Upload successful ✅");
      setSelectedFile(null);
      setFilePreview(null);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Upload failed ❌");
    } finally {
      setLoading(false);
    }
  };

  const handleClosePreview = () => {
    setSelectedFile(null);
    setFilePreview(null);
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Upload Your PDF / Report</h2>

      <form className="form-upload" onSubmit={handleUpload}>
        <input
          type="file"
          accept="application/pdf"
          onChange={handleFileChange}
          className="file-input"
        />
        <button type="submit" className="upload-btn" disabled={loading}>
          {loading ? "Uploading..." : "Upload"}
        </button>
      </form>

      {filePreview && (
        <div className="pdf-preview-container">
          <button onClick={handleClosePreview} className="close-btn">
            × Close
          </button>
          <iframe
            src={filePreview}
            title="PDF Preview"
            className="pdf-iframe"
          ></iframe>
        </div>
      )}
    </div>
  );
};

export default Form;
