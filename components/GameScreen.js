import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { getComputerMove, determineWinner, getGestureEmoji, GESTURES, RESULTS } from '../utils/gameLogic';
import { GESTURE_STATES } from '../utils/gestureDetection';

export default function GameScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [gameState, setGameState] = useState('idle'); // idle, detecting, result
  const [playerGesture, setPlayerGesture] = useState(null);
  const [computerGesture, setComputerGesture] = useState(null);
  const [result, setResult] = useState(null);
  const [detectionCountdown, setDetectionCountdown] = useState(0);
  const cameraRef = useRef(null);
  const detectionIntervalRef = useRef(null);

  useEffect(() => {
    if (detectionCountdown > 0) {
      const timer = setTimeout(() => {
        setDetectionCountdown(detectionCountdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (detectionCountdown === 0 && gameState === 'detecting') {
      handleGestureDetection();
    }
  }, [detectionCountdown, gameState]);

  useEffect(() => {
    return () => {
      if (detectionIntervalRef.current) {
        clearInterval(detectionIntervalRef.current);
      }
    };
  }, []);

  const handleGestureDetection = () => {
    // Simulate gesture detection
    // In production, this would use actual ML model
    const gestures = [GESTURES.ROCK, GESTURES.PAPER, GESTURES.SCISSORS];
    const detectedGesture = gestures[Math.floor(Math.random() * gestures.length)];
    
    setPlayerGesture(detectedGesture);
    const computerMove = getComputerMove();
    setComputerGesture(computerMove);
    
    const gameResult = determineWinner(detectedGesture, computerMove);
    setResult(gameResult);
    setGameState('result');
  };

  const startGame = () => {
    if (!permission?.granted) {
      requestPermission();
      return;
    }

    setGameState('detecting');
    setPlayerGesture(null);
    setComputerGesture(null);
    setResult(null);
    setDetectionCountdown(3);
  };

  const resetGame = () => {
    setGameState('idle');
    setPlayerGesture(null);
    setComputerGesture(null);
    setResult(null);
    setDetectionCountdown(0);
  };

  if (!permission) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.text}>Requesting camera permission...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Camera Permission Required</Text>
        <Text style={styles.text}>
          We need access to your camera to detect your hand gestures.
        </Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        ref={cameraRef}
        style={styles.camera}
        facing="front"
      >
        <View style={styles.overlay}>
          <View style={styles.header}>
            <Text style={styles.title}>Rock Paper Scissors</Text>
          </View>

          {gameState === 'idle' && (
            <View style={styles.content}>
              <Text style={styles.instructionText}>
                Show your hand gesture to the camera
              </Text>
              <Text style={styles.subInstructionText}>
                Make sure your hand is clearly visible
              </Text>
              <TouchableOpacity style={styles.startButton} onPress={startGame}>
                <Text style={styles.startButtonText}>Start Game</Text>
              </TouchableOpacity>
            </View>
          )}

          {gameState === 'detecting' && (
            <View style={styles.content}>
              <Text style={styles.countdownText}>{detectionCountdown}</Text>
              <Text style={styles.instructionText}>
                Show your gesture now!
              </Text>
              <ActivityIndicator size="large" color="#fff" style={styles.loader} />
            </View>
          )}

          {gameState === 'result' && (
            <View style={styles.content}>
              <View style={styles.resultContainer}>
                <View style={styles.gestureDisplay}>
                  <Text style={styles.gestureEmoji}>
                    {playerGesture ? getGestureEmoji(playerGesture) : '❓'}
                  </Text>
                  <Text style={styles.gestureLabel}>You</Text>
                </View>

                <Text style={styles.vsText}>VS</Text>

                <View style={styles.gestureDisplay}>
                  <Text style={styles.gestureEmoji}>
                    {computerGesture ? getGestureEmoji(computerGesture) : '❓'}
                  </Text>
                  <Text style={styles.gestureLabel}>Computer</Text>
                </View>
              </View>

              <View style={styles.resultBox}>
                <Text style={[
                  styles.resultText,
                  result === RESULTS.WIN && styles.winText,
                  result === RESULTS.LOSE && styles.loseText,
                  result === RESULTS.DRAW && styles.drawText,
                ]}>
                  {result === RESULTS.WIN && '🎉 You Win!'}
                  {result === RESULTS.LOSE && '😔 You Lose'}
                  {result === RESULTS.DRAW && '🤝 Draw'}
                </Text>
              </View>

              <TouchableOpacity style={styles.playAgainButton} onPress={resetGame}>
                <Text style={styles.playAgainButtonText}>Play Again</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  instructionText: {
    fontSize: 20,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
    fontWeight: '600',
  },
  subInstructionText: {
    fontSize: 16,
    color: '#ccc',
    textAlign: 'center',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  startButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 40,
    paddingVertical: 18,
    borderRadius: 30,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  startButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  countdownText: {
    fontSize: 80,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  loader: {
    marginTop: 20,
  },
  resultContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  gestureDisplay: {
    alignItems: 'center',
    marginHorizontal: 20,
  },
  gestureEmoji: {
    fontSize: 60,
    marginBottom: 10,
  },
  gestureLabel: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '600',
  },
  vsText: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
    marginHorizontal: 10,
  },
  resultBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 30,
    paddingVertical: 20,
    borderRadius: 15,
    marginBottom: 30,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  resultText: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  winText: {
    color: '#4CAF50',
  },
  loseText: {
    color: '#F44336',
  },
  drawText: {
    color: '#FFC107',
  },
  playAgainButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 40,
    paddingVertical: 18,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  playAgainButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  text: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
  },
});

