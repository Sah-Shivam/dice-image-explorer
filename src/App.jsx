import React, { useState, useEffect } from 'react';
import axios from 'axios';

const App = () => {
  const [dice, setDice] = useState(1);
  const [images, setImages] = useState([]);
  const [fetchNow, setFetchNow] = useState(true);

  const diceFaces = {
    1: '⚀',
    2: '⚁',
    3: '⚂',
    4: '⚃',
    5: '⚄',
    6: '⚅',
  };

  const fetchImages = async (count) => {
    try {
      const randomPage = Math.floor(Math.random() * 50) + 1;
      const res = await axios.get(`https://picsum.photos/v2/list?page=${randomPage}&limit=${count}`);
      console.log('Fetched images:', res.data);
      setImages(res.data);
    } catch (error) {
      console.error('Error fetching images:', error);
    }
  };

  useEffect(() => {
    if (fetchNow) {
      fetchImages(dice);
      setFetchNow(false);
    }
  }, [dice]);

  
  const handleRollDice = () => {
    for(let i=0;i<5;i++){
      setTimeout(() => {
    const randomDice = Math.floor(Math.random() * 6) + 1;
    if(i===4) {
      setFetchNow(true)
    }
    setDice(randomDice);},500*i)
  }};

  return (
    <div className="flex flex-col items-center justify-center bg-teal-300 min-h-screen">
      <div className="text-center mt-10 text-9xl cursor-pointer transition duration-1000" onClick={handleRollDice}>
        {diceFaces[dice]}
      </div>

      {/* <button
        onClick={handleRollDice}
        className="text-center bg-blue-400 text-white rounded-sm px-4 py-2 mt-4 cursor-pointer"
      >
        Roll Dice
      </button> */}

      <div className="flex flex-wrap justify-center gap-4 mt-8">
        {images.map((img) => (
          <img
            key={img.id}
            src={`https://picsum.photos/id/${img.id}/300/200`}
            className="w-60 h-40 object-cover rounded-md shadow"
          />
        ))}
      </div>
    </div>
  );
};

export default App;