import React, { useEffect, useState } from 'react';

const ApiExample = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Function to fetch a random dog image
  const fetchDogImage = () => {
    setLoading(true);
    setError(null);

    fetch('https://dog.ceo/api/breeds/image/random')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error);
        setLoading(false);
      });
  };

  // Optional: Load one image when the component first mounts
  useEffect(() => {
    fetchDogImage();
  }, []);

  return (
    <div >
      
      {error && <p style={{ color: 'red' }}>Error: {error.message}</p>}

      {data && (
        <div>
          <img
            src={data.message}
            alt="Random Dog"
          />
        </div>
      )}

      <button onClick={fetchDogImage}>
        Change Pic
      </button>
    </div>
  );
};

export default ApiExample;
