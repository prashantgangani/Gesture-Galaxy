import React, { useState, useRef, useEffect } from 'react';
import './Camera.css';

const Camera = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [stream, setStream] = useState(null);
    const [prediction, setPrediction] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const intervalRef = useRef(null);

    const startCamera = async () => {
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({ 
                video: { 
                    width: 640, 
                    height: 480,
                    facingMode: 'user'
                } 
            });
            setStream(mediaStream);
            if (videoRef.current) {
                videoRef.current.srcObject = mediaStream;
            }
        } catch (error) {
            console.error('Error accessing camera:', error);
            alert('Could not access camera. Please check permissions.');
        }
    };

    const stopCamera = () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
        }
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }
        setPrediction('');
    };

    const captureFrame = () => {
        if (videoRef.current && canvasRef.current) {
            const canvas = canvasRef.current;
            const video = videoRef.current;
            const ctx = canvas.getContext('2d');
            
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            ctx.drawImage(video, 0, 0);
            
            return canvas.toDataURL('image/jpeg', 0.8);
        }
        return null;
    };

    const predictSign = async () => {
        const imageData = captureFrame();
        if (!imageData) return;

        setIsLoading(true);
        try {
            console.log('Sending prediction request...');
            const response = await fetch('http://localhost:5000/api/ml/predict', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ image: imageData })
            });

            console.log('Response status:', response.status);
            console.log('Response headers:', response.headers);

            // Read response body only once
            const responseText = await response.text();
            console.log('Raw response:', responseText);
            
            if (response.ok) {
                try {
                    const result = JSON.parse(responseText);
                    console.log('Prediction result:', result);
                    setPrediction(result.prediction || 'No sign detected');
                    
                } catch (parseError) {
                    console.error('Failed to parse JSON:', parseError);
                    setPrediction(`Parse error: ${responseText}`);
                }
            } else {
                try {
                    const errorData = JSON.parse(responseText);
                    console.error('Prediction error (JSON):', errorData);
                    setPrediction(`Error: ${errorData.error || 'Unknown error'}`);
                } catch (jsonError) {
                    console.error('Failed to parse error JSON:', jsonError);
                    console.error('Raw error response:', responseText);
                    setPrediction(`HTTP ${response.status}: ${responseText}`);
                }
            }
        } catch (error) {
            console.error('Prediction error:', error);
            setPrediction(`Connection error: ${error.message}`);
        } finally {
            setIsLoading(false);
        }
    };

    const toggleCamera = () => {
        if (isOpen) {
            stopCamera();
            setIsOpen(false);
        } else {
            startCamera();
            setIsOpen(true);
        }
    };

    useEffect(() => {
        if (isOpen && stream) {
            // Start continuous prediction every 2 seconds
            intervalRef.current = setInterval(predictSign, 2000);
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isOpen, stream]);

    useEffect(() => {
        return () => {
            stopCamera();
        };
    }, []);

    return (
        <div className="camera-container">
            <button 
                className={`camera-toggle ${isOpen ? 'active' : ''}`}
                onClick={toggleCamera}
            >
                📷 {isOpen ? 'Close Camera' : 'Open Camera'}
            </button>
            
            {isOpen && (
                <div className="camera-modal">
                    <div className="camera-content">
                        <div className="video-container">
                            <video
                                ref={videoRef}
                                autoPlay
                                playsInline
                                muted
                                className="camera-video"
                            />
                            <canvas
                                ref={canvasRef}
                                style={{ display: 'none' }}
                            />
                        </div>
                        
                        <div className="prediction-container">
                            <h3>Sign Recognition</h3>
                            <div className="prediction-result">
                                {isLoading ? (
                                    <div className="loading">Analyzing...</div>
                                ) : (
                                    <div className={`prediction-text ${prediction && prediction.includes('Error') ? 'error-text' : ''}`}>
                                        {prediction || 'Show your hand sign'}
                                    </div>
                                )}
                            </div>
                            <div className="debug-info">
                                <small>Make sure your hand is clearly visible and well-lit</small>
                                {prediction && prediction.includes('Error') && (
                                    <div className="error-details">
                                        <small>Check browser console for detailed error logs</small>
                                    </div>
                                )}
                            </div>
                        </div>
                        
                        <button 
                            className="close-camera"
                            onClick={() => setIsOpen(false)}
                        >
                            ✕ Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Camera;
