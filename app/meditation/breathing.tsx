import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Animated } from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, Play, Pause } from 'lucide-react-native';

export default function BreathingScreen() {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [scaleAnim] = useState(new Animated.Value(1));

  useEffect(() => {
    if (!isActive) return;

    const cycleBreathing = () => {
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.5,
          duration: 4000,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1.5,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 4000,
          useNativeDriver: true,
        }),
      ]).start(() => {
        if (isActive) {
          cycleBreathing();
        }
      });
    };

    let phaseTimeout: ReturnType<typeof setTimeout>;
    const updatePhase = () => {
      setPhase('inhale');
      phaseTimeout = setTimeout(() => {
        setPhase('hold');
        phaseTimeout = setTimeout(() => {
          setPhase('exhale');
          phaseTimeout = setTimeout(() => {
            if (isActive) updatePhase();
          }, 4000);
        }, 2000);
      }, 4000);
    };

    cycleBreathing();
    updatePhase();

    return () => {
      scaleAnim.setValue(1);
      clearTimeout(phaseTimeout);
    };
  }, [isActive]);

  const toggleExercise = () => {
    setIsActive(!isActive);
    if (isActive) {
      scaleAnim.setValue(1);
      setPhase('inhale');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#1976D2" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Breathing Exercise</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <Text style={styles.instruction}>
          {phase === 'inhale' && 'Breathe In'}
          {phase === 'hold' && 'Hold'}
          {phase === 'exhale' && 'Breathe Out'}
        </Text>

        <View style={styles.circleContainer}>
          <Animated.View
            style={[
              styles.circle,
              {
                transform: [{ scale: scaleAnim }],
              },
            ]}
          />
        </View>

        <TouchableOpacity style={styles.controlButton} onPress={toggleExercise}>
          {isActive ? (
            <Pause size={32} color="#fff" />
          ) : (
            <Play size={32} color="#fff" />
          )}
        </TouchableOpacity>

        <View style={styles.info}>
          <Text style={styles.infoText}>4 seconds in</Text>
          <Text style={styles.infoText}>2 seconds hold</Text>
          <Text style={styles.infoText}>4 seconds out</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  instruction: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 48,
  },
  circleContainer: {
    width: 200,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 48,
  },
  circle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#6b5b9d',
  },
  controlButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#1976D2',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 48,
  },
  info: {
    alignItems: 'center',
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
});
