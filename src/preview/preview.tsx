import { useState } from "react";

function Preview() {
  const [selectedFile, setSelectedFile] = useState(null);

  function handleUpload(e) {
    const obj = e.target.files[0];
    if (!obj) return;
    setSelectedFile(URL.createObjectURL(obj));
  }

  return (
    <div className="app">
      <div>Image Upload</div>
      <div>
        <label>
          <input
            onChange={(e) => handleUpload(e)}
            type="file"
            accept="image/*"
          />
        </label>
      </div>
      <div>
        {selectedFile && (
          <img src={selectedFile} style={{ width: 200 }} alt={"preview"} />
        )}
      </div>
    </div>
  );
}

export default Preview;
