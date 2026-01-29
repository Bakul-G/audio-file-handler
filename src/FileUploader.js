import "./styles.css";
import logo from "./OIP.jpg";
import { useState } from "react";

function FileUploader() {
  const [audioFile, setAudioFile] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [llmAnalysis, setLlmAnalysis] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // ======================
  // Common Upload Function
  // ======================
  const uploadFile = async (file, fieldName, url) => {
    if (!file) {
      alert("Please select a file first");
      return;
    }

    const formData = new FormData();
    formData.append(fieldName, file);

    try {
      setLoading(true);
      setStatus("Uploading...");

      const res = await fetch(url, {
        method: "POST",
        body: formData
      });

      const data = await res.json();
      setStatus(data.message);

      // If there's LLM analysis in the response, display it
      if (data.result?.llm_analysis) {
        let analysisData = data.result.llm_analysis;
        
        // If it's an object with llm_analysis property (nested structure)
        if (typeof analysisData === 'object' && analysisData.llm_analysis) {
          analysisData = analysisData.llm_analysis;
        }
        
        // Parse the llm_analysis if it's a string (it contains escaped JSON)
        if (typeof analysisData === 'string') {
          try {
            analysisData = JSON.parse(analysisData);
          } catch (e) {
            console.error('Failed to parse llm_analysis:', e);
          }
        }
        
        setLlmAnalysis(analysisData);
        setShowModal(true);
      }
    } catch (err) {
      console.error(err);
      setStatus("Upload failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h1 className="title">
        Welcome to Magic Bus Foundation Volunteer Portal
      </h1>

      <img src={logo} alt="Magic bus logo" className="center-logo" />

      <div className="upload-card">

        {/* AUDIO SECTION */}
        <h2>Upload Interview Audio</h2>
        <input
          type="file"
          accept=".wav"
          onChange={(e) => setAudioFile(e.target.files[0])}
        />
        <button
          disabled={loading}
          onClick={() =>
            uploadFile(audioFile, "audio", "http://localhost:5000/upload")
          }
        >
          Submit Audio
        </button>

        <hr style={{ margin: "20px 0" }} />

        {/* IMAGE SECTION */}
        <h2>Upload Image</h2>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files[0])}
        />
        <button
          disabled={loading}
          onClick={() =>
            uploadFile(imageFile, "image", "http://localhost:5000/upload-image")
          }
        >
          Submit Image
        </button>

        <p>{status}</p>
      </div>

      {/* LLM Analysis Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Analysis Results</h2>
              <button className="close-btn" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <pre className="json-display">
                {JSON.stringify(llmAnalysis, null, 2)}
              </pre>
            </div>
            <div className="modal-footer">
              <button className="close-modal-btn" onClick={() => setShowModal(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FileUploader;
