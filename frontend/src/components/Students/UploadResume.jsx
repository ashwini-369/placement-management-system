import React, { useState, useEffect } from 'react';
import axios from 'axios';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';

const BASE_URL = import.meta.env.VITE_BACKEND_URL;

const UploadResume = ({ fetchCurrentUserData }) => {
  const [uploadStatus, setUploadStatus] = useState('');
  const [currentUser, setCurrentUser] = useState({
    id: '',
    role: '',
  });

  // get current user
  useEffect(() => {
    const token = localStorage.getItem('token');

    axios.get(`${BASE_URL}/user/detail`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then(res => {
      setCurrentUser({
        id: res.data.id,
        role: res.data.role
      });
    })
    .catch(err => console.log(err));
  }, []);

  // upload resume
  const handleSubmit = async (e) => {
    const file = e.target.files[0];
    if (!file) {
      setUploadStatus("Select file first");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);
    formData.append("userId", currentUser.id);

    try {
      const token = localStorage.getItem("token");

      const res = await axios.post(
        `${BASE_URL}/student/upload-resume`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data"
          }
        }
      );

      console.log(res.data);
      setUploadStatus("✅ Resume uploaded successfully");

      if (fetchCurrentUserData) fetchCurrentUserData();

    } catch (error) {
      console.log(error.response?.data);
      setUploadStatus("❌ Upload failed");
    }
  };

  return (
    <>
      <FloatingLabel label="Upload Resume">
        <Form.Control
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={handleSubmit}
        />
      </FloatingLabel>

      {uploadStatus && (
        <p style={{color:"red", marginTop:"5px"}}>{uploadStatus}</p>
      )}
    </>
  );
};

export default UploadResume;