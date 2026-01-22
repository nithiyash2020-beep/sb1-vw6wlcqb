import { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity, TextInput, Modal } from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, Plus, Check, Play } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

interface ExerciseVideo {
  id: string;
  name: string;
  video_url: string;
  duration_minutes: number;
  calories_per_session: number;
  muscle_group: string;
  difficulty: string;
}

interface UserExercisePlan {
  id: string;
  exercise_video_id: string;
  duration_minutes: number;
  completed: boolean;
  exercise_videos: ExerciseVideo;
}

export default function ExerciseScreen() {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [caloriesBurnt, setCaloriesBurnt] = useState(0);
  const [stepCount, setStepCount] = useState(0);
  const [userExercises, setUserExercises] = useState<UserExercisePlan[]>([]);
  const [showVideoLibrary, setShowVideoLibrary] = useState(false);
  const [availableVideos, setAvailableVideos] = useState<ExerciseVideo[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    loadExercisePlans();
    loadAvailableVideos();
  }, [selectedDay]);

  const loadExercisePlans = async () => {
    if (!user) return;

    const { data } = await supabase
      .from('user_exercise_plans')
      .select('*, exercise_videos(*)')
      .eq('user_id', user.id)
      .eq('day_of_week', selectedDay.toLowerCase());

    if (data) {
      setUserExercises(data as UserExercisePlan[]);
      const totalCalories = data
        .filter((ex: any) => ex.completed)
        .reduce((sum: number, ex: any) => sum + (ex.exercise_videos?.calories_per_session || 0), 0);
      setCaloriesBurnt(totalCalories);
    }
  };

  const loadAvailableVideos = async () => {
    const { data } = await supabase
      .from('exercise_videos')
      .select('*')
      .order('name');

    if (data) {
      setAvailableVideos(data);
    }
  };

  const addExerciseToDay = async (video: ExerciseVideo) => {
    if (!user) return;

    await supabase.from('user_exercise_plans').insert({
      user_id: user.id,
      day_of_week: selectedDay.toLowerCase(),
      exercise_video_id: video.id,
      duration_minutes: video.duration_minutes,
      completed: false,
    });

    setShowVideoLibrary(false);
    loadExercisePlans();
  };

  const toggleExerciseComplete = async (exerciseId: string, currentStatus: boolean) => {
    await supabase
      .from('user_exercise_plans')
      .update({ completed: !currentStatus })
      .eq('id', exerciseId);

    loadExercisePlans();
  };

  const updateDuration = async (exerciseId: string, duration: number) => {
    await supabase
      .from('user_exercise_plans')
      .update({ duration_minutes: duration })
      .eq('id', exerciseId);

    loadExercisePlans();
  };

  const deleteExercise = async (exerciseId: string) => {
    await supabase
      .from('user_exercise_plans')
      .delete()
      .eq('id', exerciseId);

    loadExercisePlans();
  };

  const filteredVideos = availableVideos.filter((video) =>
    video.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#2196F3" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Exercise Plan</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Calories Burnt</Text>
            <Text style={styles.statValue}>{caloriesBurnt} kcal</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Step Count</Text>
            <Text style={styles.statValue}>{stepCount}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Select Day</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.daysScroll}
          contentContainerStyle={styles.daysContainer}
        >
          {days.map((day) => (
            <TouchableOpacity
              key={day}
              style={[styles.dayChip, selectedDay === day && styles.dayChipActive]}
              onPress={() => setSelectedDay(day)}
            >
              <Text style={[styles.dayText, selectedDay === day && styles.dayTextActive]}>
                {day}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.tableHeader}>
          <Text style={styles.sectionTitle}>Exercise Schedule</Text>
          <TouchableOpacity style={styles.addButton} onPress={() => setShowVideoLibrary(true)}>
            <Plus size={20} color="#fff" />
            <Text style={styles.addButtonText}>Add Exercise</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.table}>
          <View style={styles.tableHeaderRow}>
            <Text style={[styles.tableHeaderText, { flex: 3 }]}>Exercise</Text>
            <Text style={[styles.tableHeaderText, { flex: 1 }]}>Duration</Text>
            <Text style={[styles.tableHeaderText, { flex: 1 }]}>Calories</Text>
            <Text style={[styles.tableHeaderText, { flex: 1 }]}>Done</Text>
          </View>

          {userExercises.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No exercises planned for {selectedDay}</Text>
              <Text style={styles.emptySubtext}>Tap "Add Exercise" to get started</Text>
            </View>
          ) : (
            userExercises.map((exercise) => (
              <View key={exercise.id} style={styles.tableRow}>
                <View style={{ flex: 3 }}>
                  <Text style={styles.exerciseName}>{exercise.exercise_videos.name}</Text>
                  <Text style={styles.exerciseDetail}>{exercise.exercise_videos.muscle_group}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <TextInput
                    style={styles.durationInput}
                    value={exercise.duration_minutes.toString()}
                    keyboardType="numeric"
                    onChangeText={(text) => {
                      const duration = parseInt(text) || 0;
                      updateDuration(exercise.id, duration);
                    }}
                  />
                </View>
                <Text style={[styles.tableCellText, { flex: 1 }]}>
                  {Math.round((exercise.duration_minutes / exercise.exercise_videos.duration_minutes) * exercise.exercise_videos.calories_per_session)}
                </Text>
                <TouchableOpacity
                  style={[styles.checkbox, { flex: 1 }]}
                  onPress={() => toggleExerciseComplete(exercise.id, exercise.completed)}
                >
                  {exercise.completed && <Check size={20} color="#4CAF50" />}
                </TouchableOpacity>
              </View>
            ))
          )}
        </View>
      </ScrollView>

      <Modal visible={showVideoLibrary} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Exercise Video Library</Text>
              <TouchableOpacity onPress={() => setShowVideoLibrary(false)}>
                <Text style={styles.closeButton}>Close</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.searchContainer}>
              <TextInput
                style={styles.searchInput}
                placeholder="Search exercises..."
                placeholderTextColor="#999"
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>

            <ScrollView style={styles.videoList}>
              {filteredVideos.map((video) => (
                <TouchableOpacity
                  key={video.id}
                  style={styles.videoCard}
                  onPress={() => addExerciseToDay(video)}
                >
                  <View style={styles.videoIcon}>
                    <Play size={24} color="#2196F3" />
                  </View>
                  <View style={styles.videoInfo}>
                    <Text style={styles.videoName}>{video.name}</Text>
                    <Text style={styles.videoDetails}>
                      {video.duration_minutes} min • {video.calories_per_session} cal • {video.muscle_group}
                    </Text>
                  </View>
                  <Plus size={20} color="#2196F3" />
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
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
    backgroundColor: '#fff',
    borderBottomWidth: 2,
    borderBottomColor: '#2196F3',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2196F3',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  statsCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
    borderWidth: 2,
    borderColor: '#2196F3',
    shadowColor: '#2196F3',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 16,
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2196F3',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  daysScroll: {
    maxHeight: 50,
    marginBottom: 24,
  },
  daysContainer: {
    gap: 8,
  },
  dayChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  dayChipActive: {
    backgroundColor: '#2196F3',
    borderColor: '#2196F3',
  },
  dayText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  dayTextActive: {
    color: '#fff',
  },
  tableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#2196F3',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  table: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#2196F3',
    shadowColor: '#2196F3',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  tableHeaderRow: {
    flexDirection: 'row',
    backgroundColor: '#f5f5f5',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  tableHeaderText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#333',
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
    alignItems: 'center',
  },
  exerciseName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  exerciseDetail: {
    fontSize: 12,
    color: '#666',
  },
  tableCellText: {
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
  },
  durationInput: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    textAlign: 'center',
    fontSize: 14,
    color: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  checkbox: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  emptyState: {
    paddingVertical: 48,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  closeButton: {
    fontSize: 16,
    color: '#2196F3',
    fontWeight: '600',
  },
  searchContainer: {
    padding: 16,
  },
  searchInput: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#1a1a1a',
  },
  videoList: {
    flex: 1,
    padding: 16,
  },
  videoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    marginBottom: 12,
  },
  videoIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoInfo: {
    flex: 1,
  },
  videoName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  videoDetails: {
    fontSize: 13,
    color: '#666',
  },
});
