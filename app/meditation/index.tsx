import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, Sparkles, Wind, Brain as BrainIcon, Smile, Music } from 'lucide-react-native';

interface MeditationCardProps {
  title: string;
  icon: any;
  color: string;
  onPress: () => void;
}

function MeditationCard({ title, icon: Icon, color, onPress }: MeditationCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.iconContainer}>
        <Icon size={24} color="#2196F3" />
      </View>
      <Text style={styles.cardTitle}>{title}</Text>
    </TouchableOpacity>
  );
}

export default function MeditationScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#1976D2" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Meditation</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Categories</Text>
        <MeditationCard
          title="Mood check-in"
          icon={Sparkles}
          color="#8b6b47"
          onPress={() => router.push('/meditation/mood')}
        />
        <MeditationCard
          title="Breathing exercises"
          icon={Wind}
          color="#6b5b9d"
          onPress={() => router.push('/meditation/breathing')}
        />
        <MeditationCard
          title="Meditation sessions"
          icon={BrainIcon}
          color="#1e88e5"
          onPress={() => router.push('/meditation/sessions')}
        />

        <Text style={styles.sectionTitle}>Quick Options</Text>
        <MeditationCard
          title="Quick calm"
          icon={Smile}
          color="#4caf50"
          onPress={() => router.push('/meditation/player?type=quick_calm')}
        />
        <MeditationCard
          title="Guided session"
          icon={BrainIcon}
          color="#1e88e5"
          onPress={() => router.push('/meditation/player?type=guided')}
        />
        <MeditationCard
          title="Sleep music"
          icon={Music}
          color="#6b5b9d"
          onPress={() => router.push('/meditation/player?type=sleep_music')}
        />
      </ScrollView>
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
    fontSize: 18,
    fontWeight: '700',
    color: '#2196F3',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
    marginTop: 8,
    marginBottom: 16,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#2196F3',
    shadowColor: '#2196F3',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    backgroundColor: '#E3F2FD',
    borderWidth: 1,
    borderColor: '#2196F3',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    flex: 1,
  },
});
