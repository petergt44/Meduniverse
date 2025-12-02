# Rock-Paper-Scissors AI Mobile App

A React Native mobile app that allows users to play Rock-Paper-Scissors using their mobile camera. The app recognizes hand gestures (rock, paper, or scissors) and automatically plays against a computer opponent.

## Features

- 📱 **Real-time Camera Integration**: Uses device camera to capture hand gestures
- ✋ **Gesture Detection**: Detects Rock, Paper, and Scissors hand gestures
- 🎮 **Game Logic**: Automatic computer opponent with random move selection
- 🎨 **Modern UI**: Clean, intuitive user interface with visual feedback
- ⚡ **Instant Results**: Real-time game results display (Win/Lose/Draw)

## Tech Stack

- **React Native** with **Expo** framework
- **expo-camera** for camera access and frame capture
- **TensorFlow.js** (prepared for ML model integration)
- JavaScript/ES6+

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher recommended)
- **npm** or **yarn**
- **Expo CLI** (installed globally or via npx)
- **Expo Go** app on your mobile device (for testing)
  - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
  - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Meduniverse
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the Expo development server**
   ```bash
   npm start
   ```
   or
   ```bash
   npx expo start
   ```

4. **Run on your device**
   - Scan the QR code with Expo Go app (iOS) or Camera app (Android)
   - Or press `a` for Android emulator, `i` for iOS simulator

## Building for Production

### Android APK

1. **Install EAS CLI** (if not already installed)
   ```bash
   npm install -g eas-cli
   ```

2. **Configure EAS**
   ```bash
   eas build:configure
   ```

3. **Build APK**
   ```bash
   eas build --platform android --profile preview
   ```

4. **Download and install** the APK from the provided link

### iOS (requires macOS)

1. **Build for iOS**
   ```bash
   eas build --platform ios --profile preview
   ```

## How to Play

1. **Launch the app** on your mobile device
2. **Grant camera permission** when prompted
3. **Tap "Start Game"** to begin
4. **Show your gesture** (Rock ✊, Paper ✋, or Scissors ✌️) to the camera during the 3-second countdown
5. **View the result** - the app will display your move, the computer's move, and the outcome
6. **Tap "Play Again"** to start a new round

## Gesture Detection Approach

The app uses camera frame capture to detect hand gestures. The current implementation includes:

- **Camera Frame Processing**: Captures frames from the device camera
- **Gesture Recognition**: Analyzes hand position and shape
- **ML-Ready Architecture**: Structure prepared for integration with:
  - MediaPipe Hands
  - TensorFlow.js hand pose detection
  - Custom ML models

### Current Implementation

The gesture detection currently uses a simplified approach that can be enhanced with:
- MediaPipe Hands for hand landmark detection
- TensorFlow.js models for gesture classification
- Custom trained models for Rock-Paper-Scissors recognition

### Future Enhancements

- Real-time hand landmark detection using MediaPipe
- ML model integration for accurate gesture recognition
- Confidence scoring for detected gestures
- Hand tracking visualization

## Project Structure

```
Meduniverse/
├── App.js                 # Main app entry point
├── components/
│   └── GameScreen.js      # Main game component with camera
├── utils/
│   ├── gameLogic.js       # Game rules and winner determination
│   └── gestureDetection.js # Gesture detection utilities
├── assets/                # App icons and images
├── app.json              # Expo configuration
└── package.json          # Dependencies
```

## Game Logic

The game follows standard Rock-Paper-Scissors rules:
- **Rock** ✊ beats **Scissors** ✌️
- **Paper** ✋ beats **Rock** ✊
- **Scissors** ✌️ beats **Paper** ✋
- Same gestures result in a **Draw** 🤝

The computer opponent randomly selects its move for each round.

## Permissions

The app requires the following permissions:
- **Camera**: To capture hand gestures for game play

## Troubleshooting

### Camera Permission Issues
- Ensure camera permissions are granted in device settings
- Restart the app if permissions are denied

### Build Issues
- Clear cache: `npx expo start -c`
- Reinstall dependencies: `rm -rf node_modules && npm install`

### Expo Go Limitations
- Some native features may require a development build
- Use `eas build` for full native functionality

## Development

### Running in Development Mode
```bash
npm start
```

### Running on Specific Platform
```bash
npm run android  # Android
npm run ios      # iOS (macOS only)
npm run web      # Web browser
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available for educational purposes.

## Acknowledgments

- Built with [Expo](https://expo.dev/)
- Camera functionality powered by [expo-camera](https://docs.expo.dev/versions/latest/sdk/camera/)
- Prepared for ML integration with [TensorFlow.js](https://www.tensorflow.org/js)

## Contact

For questions or issues, please open an issue on the GitHub repository.

