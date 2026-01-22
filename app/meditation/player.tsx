import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, Play, Pause, SkipBack, SkipForward } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';

export default function MusicPlayerScreen() {
  const { type } = useLocalSearchParams<{ type: string }>();
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const { user } = useAuth();

  const titles: { [key: string]: string } = {
    quick_calm: 'Quick Calm',
    guided: 'Guided Meditation',
    sleep_music: 'Sleep Music',
  };

  const durations: { [key: string]: number } = {
    quick_calm: 5,
    guided: 15,
    sleep_music: 30,
  };

  useEffect(() => {
    if (type) {
      setDuration(durations[type] || 10);
    }
  }, [type]);

  const handleFinish = async () => {
    if (!user || !type) return;

    await supabase.from('meditation_sessions').insert({
      user_id: user.id,
      session_type: type,
      duration_minutes: duration,
      completed: true,
    });

    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#1976D2" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{type ? titles[type] : 'Player'}</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.artwork}>
          <View style={styles.artworkPlaceholder} />
        </View>

        <Text style={styles.title}>{type ? titles[type] : 'Meditation'}</Text>
        <Text style={styles.duration}>{duration} minutes</Text>

        <View style={styles.controls}>
          <TouchableOpacity style={styles.controlButton}>
            <SkipBack size={32} color="#fff" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.playButton}
            onPress={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? (
              <Pause size={40} color="#fff" />
            ) : (
              <Play size={40} color="#fff" />
            )}
          </TouchableOpacity>

          <TouchableOpacity style={styles.controlButton}>
            <SkipForward size={32} color="#fff" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.finishButton} onPress={handleFinish}>
          <Text style={styles.finishButtonText}>Complete Session</Text>
        </TouchableOpacity>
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
  artwork: {
    width: 250,
    height: 250,
    marginBottom: 48,
  },
  artworkPlaceholder: {
    width: '100%',
    height: '100%',
    borderRadius: 125,
    backgroundColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  duration: {
    fontSize: 16,
    color: '#666',
    marginBottom: 48,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 32,
    marginBottom: 48,
  },
  controlButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  playButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#1976D2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  finishButton: {
    backgroundColor: '#4a90e2',
    borderRadius: 12,
    paddingHorizontal: 32,
    paddingVertical: 16,
  },
  finishButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
