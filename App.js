import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  StatusBar,
  Image
} from 'react-native';

// Import images
const images = {
  QUESTION: require('./assets/images/imc.png'),
  UNDERWEIGHT: require('./assets/images/maigre.png'),
  NORMAL: require('./assets/images/normal.png'),
  OVERWEIGHT: require('./assets/images/surpoids.png'),
  OBESE: require('./assets/images/obese.png'),
  EXTREMELY_OBESE: require('./assets/images/t_obese.png'), // Nouvelle image
};

export default function App() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [imc, setImc] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const calculateIMC = () => {
    if (!weight || !height) {
      Alert.alert('Erreur', 'Veuillez entrer votre poids et taille');
      return;
    }

    const weightNum = parseFloat(weight.replace(',', '.'));
    const heightNum = parseFloat(height.replace(',', '.')) / 100;

    if (isNaN(weightNum) || isNaN(heightNum) || heightNum === 0) {
      Alert.alert('Erreur', 'Veuillez entrer des valeurs valides');
      return;
    }

    const calculatedIMC = weightNum / (heightNum * heightNum);
    setImc(calculatedIMC.toFixed(2).replace('.', ','));
    setShowResult(true);
  };

  const resetCalculator = () => {
    setWeight('');
    setHeight('');
    setImc(null);
    setShowResult(false);
  };

  const getIMCCategory = () => {
    if (!imc) return null;

    const imcNum = parseFloat(imc.replace(',', '.'));
    if (imcNum < 18.5) return 'UNDERWEIGHT';
    if (imcNum >= 18.5 && imcNum < 25) return 'NORMAL';
    if (imcNum >= 25 && imcNum < 30) return 'OVERWEIGHT';
    if (imcNum >= 30 && imcNum < 35) return 'OBESE';
    return 'EXTREMELY_OBESE'; // Nouvelle catégorie
  };

  const renderCategoryImage = () => {
    const category = getIMCCategory();
    if (!category) return null;

    return (
      <View style={styles.categoryContainer}>
        <Image
          source={images[category]}
          style={styles.categoryImage}
          resizeMode="contain"
        />
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>IMC For II-Master BDCC 1</Text>
          <Image
            source={images.QUESTION}
            style={styles.questionImage}
            resizeMode="contain"
          />
        </View>

        {!showResult ? (
          // Input Screen
          <View style={styles.mainContent}>
            <View style={styles.inputSection}>
              <Text style={styles.sectionTitle}>Poids</Text>
              <Text style={styles.placeholderText}>Entrez votre poids</Text>
              <View style={styles.inputRow}>
                <TextInput
                  style={styles.input}
                  value={weight}
                  onChangeText={setWeight}
                  keyboardType="numeric"
                  placeholder="0"
                  placeholderTextColor="#666"
                />
                <Text style={styles.unit}>Kg</Text>
              </View>
            </View>

            <View style={styles.inputSection}>
              <Text style={styles.sectionTitle}>Taille</Text>
              <Text style={styles.placeholderText}>Entrez votre taille</Text>
              <View style={styles.inputRow}>
                <TextInput
                  style={styles.input}
                  value={height}
                  onChangeText={setHeight}
                  keyboardType="numeric"
                  placeholder="0"
                  placeholderTextColor="#666"
                />
                <Text style={styles.unit}>Cm</Text>
              </View>
            </View>

            <View style={styles.separator} />

            <TouchableOpacity style={styles.calculateButton} onPress={calculateIMC}>
              <Text style={styles.calculateButtonText}>Calculer IMC</Text>
            </TouchableOpacity>

            <View style={styles.resultPlaceholder}>
              <Text style={styles.resultTitle}>Votre IMC est:</Text>
            </View>
          </View>
        ) : (
          // Result Screen
          <View style={styles.mainContent}>
            <View style={styles.resultSection}>
              <Text style={styles.sectionTitle}>Poids</Text>
              <View style={styles.valueDisplay}>
                <Text style={styles.value}>{weight}</Text>
                <Text style={styles.unit}>Kg</Text>
              </View>
            </View>

            <View style={styles.resultSection}>
              <Text style={styles.sectionTitle}>Taille</Text>
              <View style={styles.valueDisplay}>
                <Text style={styles.value}>{height}</Text>
                <Text style={styles.unit}>Cm</Text>
              </View>
            </View>

            <View style={styles.separator} />

            <TouchableOpacity style={styles.calculateButton} onPress={resetCalculator}>
              <Text style={styles.calculateButtonText}>Calculer IMC</Text>
            </TouchableOpacity>

            <View style={styles.resultDisplay}>
              <Text style={styles.resultTitle}>Votre IMC est:</Text>
              <Text style={styles.imcValue}>{imc}</Text>
            </View>

            {renderCategoryImage()}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  header: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    alignItems: 'center',
    justifyContent: 'center',
    height: 90,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#000',
    marginBottom: 4,
  },
  questionImage: {
    width: 160,
    height: 40,
  },
  mainContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  inputSection: {
    marginBottom: 20,
  },
  resultSection: {
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  placeholderText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 6,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    paddingVertical: 4,
  },
  valueDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    paddingVertical: 4,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#000',
    paddingVertical: 6,
  },
  value: {
    flex: 1,
    fontSize: 16,
    color: '#000',
    paddingVertical: 6,
    fontWeight: '500',
  },
  unit: {
    fontSize: 16,
    color: '#000',
    fontWeight: '500',
    marginLeft: 8,
  },
  separator: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 15,
  },
  calculateButton: {
    backgroundColor: '#f0f0f0',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#d0d0d0',
  },
  calculateButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  resultPlaceholder: {
    alignItems: 'center',
    paddingVertical: 15,
  },
  resultDisplay: {
    alignItems: 'center',
    paddingVertical: 15,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  imcValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
  },
  categoryContainer: {
    alignItems: 'center',
    marginVertical: 15,
  },
  categoryImage: {
    width: 280,
    height: 150,
  },
});