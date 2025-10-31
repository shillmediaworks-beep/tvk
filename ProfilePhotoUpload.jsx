import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { storage } from '../../firebase';
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { useNavigate } from 'react-router-dom';
import Header from '../../components/Header';

function ProfilePhotoUpload() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const handleImageChange = (e) => {
    if (e.target.files[0]) {
      const file = e.target.files[0];
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleUpload = async () => {
    if (!image || !currentUser) {
      setError('Please select an image and ensure you are logged in.');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    const storageRef = ref(storage, `profile_photos/${currentUser.uid}/${image.name}`);

    try {
      const snapshot = await uploadBytes(storageRef, image);
      const downloadURL = await getDownloadURL(snapshot.ref);

      // Here you would typically save the downloadURL to your user's profile in your database.
      // For this example, we'll just show a success message.
      // Example API call:
      /*
      const token = await currentUser.getIdToken();
      await fetch('/api/user/update-photo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ photoURL: downloadURL })
      });
      */

      setSuccess(`Photo uploaded successfully! URL: ${downloadURL}`);
      // Optionally, navigate back or to the profile page
      // navigate('/profile');
    } catch (err) {
      setError('Failed to upload image. Please try again.');
      console.error('Upload error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Header title="Upload Profile Photo" />
      <div className="p-4 space-y-4">
        <h2 className="text-xl font-semibold">Change Your Profile Photo</h2>
        
        <div className="flex flex-col items-center space-y-4">
          <input 
            type="file" 
            onChange={handleImageChange} 
            accept="image/*"
            className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
          />

          {preview && (
            <div className="mt-4">
              <img 
                src={preview} 
                alt="Preview" 
                className="w-48 h-48 rounded-full object-cover shadow-lg" 
                onContextMenu={(e) => e.preventDefault()} />
            </div>
          )}

          <button 
            onClick={handleUpload} 
            disabled={loading || !image}
            className="w-full bg-green-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:bg-green-400"
          >
            {loading ? 'Uploading...' : 'Upload Photo'}
          </button>
        </div>

        {error && <p className="text-red-500 text-center">{error}</p>}
        {success && <p className="text-green-500 text-center">{success}</p>}
      </div>
    </div>
  );
}

export default ProfilePhotoUpload;