import { useState } from "react";
import axios from "axios";

function UploadExcel() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file!");
      return;
    }
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post("http://localhost:5000/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMessage(res.data.message + " Rows inserted: " + res.data.rows);
    } catch (err) {
      console.error(err);
      setMessage("Error uploading file!");
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold">Upload Excel File</h2>
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        className="block my-2"
      />
      <button
        onClick={handleUpload}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Upload
      </button>
      <p className="mt-2">{message}</p>
    </div>
  );
}

export default UploadExcel;
