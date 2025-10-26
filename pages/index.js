import { useState } from 'react';
import Head from 'next/head';

export default function Home() {
  const [speed, setSpeed] = useState(0);
  const [distance, setDistance] = useState(0);
  const [isRiding, setIsRiding] = useState(false);

  const bikes = [
    { name: 'Mountain Bike', type: 'Off-road', speed: '25-35 km/h', terrain: 'Rocky trails' },
    { name: 'Road Bike', type: 'Speed', speed: '35-45 km/h', terrain: 'Paved roads' },
    { name: 'Hybrid Bike', type: 'Versatile', speed: '20-30 km/h', terrain: 'Mixed' },
    { name: 'BMX', type: 'Tricks', speed: '15-25 km/h', terrain: 'Skate parks' },
  ];

  const startRide = () => {
    setIsRiding(true);
    const speedInterval = setInterval(() => {
      setSpeed(prev => Math.min(prev + Math.random() * 5, 40));
    }, 500);

    const distanceInterval = setInterval(() => {
      setDistance(prev => prev + 0.1);
    }, 100);

    setTimeout(() => {
      clearInterval(speedInterval);
      clearInterval(distanceInterval);
      setIsRiding(false);
    }, 10000);
  };

  return (
    <>
      <Head>
        <title>Bike Explorer</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="container">
        <header>
          <h1>🚴 Bike Explorer</h1>
          <p>Explore different types of bikes and track your virtual ride</p>
        </header>

        <section className="dashboard">
          <div className="meter">
            <div className="meter-label">Speed</div>
            <div className="meter-value">{speed.toFixed(1)} km/h</div>
          </div>
          <div className="meter">
            <div className="meter-label">Distance</div>
            <div className="meter-value">{distance.toFixed(2)} km</div>
          </div>
          <button
            onClick={startRide}
            disabled={isRiding}
            className="ride-button"
          >
            {isRiding ? 'Riding...' : 'Start Virtual Ride'}
          </button>
        </section>

        <section className="bikes-grid">
          {bikes.map((bike, index) => (
            <div key={index} className="bike-card">
              <h3>{bike.name}</h3>
              <div className="bike-detail">
                <span className="label">Type:</span> {bike.type}
              </div>
              <div className="bike-detail">
                <span className="label">Speed:</span> {bike.speed}
              </div>
              <div className="bike-detail">
                <span className="label">Terrain:</span> {bike.terrain}
              </div>
            </div>
          ))}
        </section>

        <style jsx>{`
          .container {
            min-height: 100vh;
            padding: 2rem;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          }

          header {
            text-align: center;
            margin-bottom: 3rem;
          }

          h1 {
            font-size: 3rem;
            margin-bottom: 0.5rem;
          }

          .dashboard {
            display: flex;
            gap: 2rem;
            justify-content: center;
            align-items: center;
            margin-bottom: 3rem;
            flex-wrap: wrap;
          }

          .meter {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(10px);
            padding: 1.5rem 2rem;
            border-radius: 15px;
            text-align: center;
            min-width: 150px;
          }

          .meter-label {
            font-size: 0.9rem;
            opacity: 0.8;
            margin-bottom: 0.5rem;
          }

          .meter-value {
            font-size: 2rem;
            font-weight: bold;
          }

          .ride-button {
            background: #ff6b6b;
            color: white;
            border: none;
            padding: 1rem 2rem;
            font-size: 1.1rem;
            border-radius: 25px;
            cursor: pointer;
            transition: all 0.3s ease;
            font-weight: bold;
          }

          .ride-button:hover:not(:disabled) {
            background: #ff5252;
            transform: scale(1.05);
          }

          .ride-button:disabled {
            opacity: 0.6;
            cursor: not-allowed;
          }

          .bikes-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 1.5rem;
            max-width: 1200px;
            margin: 0 auto;
          }

          .bike-card {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(10px);
            padding: 1.5rem;
            border-radius: 15px;
            transition: transform 0.3s ease;
          }

          .bike-card:hover {
            transform: translateY(-5px);
          }

          .bike-card h3 {
            margin-top: 0;
            margin-bottom: 1rem;
            font-size: 1.5rem;
          }

          .bike-detail {
            margin-bottom: 0.5rem;
          }

          .label {
            font-weight: bold;
            opacity: 0.8;
          }

          @media (max-width: 768px) {
            h1 {
              font-size: 2rem;
            }

            .dashboard {
              flex-direction: column;
            }
          }
        `}</style>

        <style jsx global>{`
          * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
          }

          body {
            margin: 0;
            padding: 0;
          }
        `}</style>
      </div>
    </>
  );
}
