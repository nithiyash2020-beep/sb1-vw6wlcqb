import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, Heart, Wind, Thermometer, Moon, Brain as BrainIcon, Droplet } from 'lucide-react-native';

interface MetricCardProps {
  title: string;
  icon: any;
  value: string;
  unit: string;
  color: string;
}

function MetricCard({ title, icon: Icon, value, unit, color }: MetricCardProps) {
  return (
    <View style={styles.metricCard}>
      <View style={[styles.metricIcon, { backgroundColor: color + '20' }]}>
        <Icon size={24} color={color} />
      </View>
      <View style={styles.metricInfo}>
        <Text style={styles.metricTitle}>{title}</Text>
        <Text style={styles.metricValue}>
          {value} <Text style={styles.metricUnit}>{unit}</Text>
        </Text>
      </View>
    </View>
  );
}

export default function HealthSyncScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#1976D2" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Health Sync</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Vitals</Text>
        <MetricCard
          title="Heart rate"
          icon={Heart}
          value="72"
          unit="bpm"
          color="#e74c3c"
        />
        <MetricCard
          title="Blood oxygen"
          icon={Wind}
          value="98"
          unit="%"
          color="#4a90e2"
        />
        <MetricCard
          title="Body temperature"
          icon={Thermometer}
          value="36.6"
          unit="°C"
          color="#f39c12"
        />

        <Text style={styles.sectionTitle}>Sleep</Text>
        <MetricCard
          title="Sleep duration"
          icon={Moon}
          value="7.5"
          unit="hours"
          color="#6b5b9d"
        />

        <Text style={styles.sectionTitle}>Mental Health</Text>
        <MetricCard
          title="Stress level"
          icon={BrainIcon}
          value="Low"
          unit=""
          color="#1e88e5"
        />

        <Text style={styles.sectionTitle}>Hydration</Text>
        <MetricCard
          title="Water intake"
          icon={Droplet}
          value="1500"
          unit="ml"
          color="#4a90e2"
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
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginTop: 8,
    marginBottom: 16,
  },
  metricCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  metricIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  metricInfo: {
    flex: 1,
  },
  metricTitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  metricUnit: {
    fontSize: 14,
    fontWeight: 'normal',
    color: '#666',
  },
});
