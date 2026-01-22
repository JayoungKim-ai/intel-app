import { SafeAreaProvider } from "react-native-safe-area-context";
import ImageClassifier from "./components/ImageClassifier";
const App = () => {
  return (
    <SafeAreaProvider>
      <ImageClassifier />
    </SafeAreaProvider>
  );
};
export default App;
