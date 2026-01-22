import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Header from '@/components/Header';
import { TrendingUp, TrendingDown, Activity, Apple, Droplets, Heart } from 'lucide-react-native';

interface MetricRowProps {
  label: string;
  value: string;
  change?: number;
}

function MetricRow({ label, value, change }: MetricRowProps) {
  return (
    <View style={styles.metricRow}>
      <Text style={styles.metricLabel}>{label}</Text>
      <View style={styles.metricValueContainer}>
        <Text style={styles.metricValue}>{value}</Text>
        {change !== undefined && (
          <View style={styles.changeContainer}>
            {change >= 0 ? (
              <TrendingUp size={16} color="#1e88e5" />
            ) : (
              <TrendingDown size={16} color="#e74c3c" />
            )}
            <Text style={[styles.changeText, { color: change >= 0 ? '#1e88e5' : '#e74c3c' }]}>
              {Math.abs(change)}%
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

export default function ReportsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#f093fb', '#f5576c']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.headerGradient}
      >
        <Header title="Reports" showSearch={false} />
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Your Progress</Text>
          <Text style={styles.headerSubtitle}>Track your health journey</Text>
        </View>
      </LinearGradient>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.periodSelector}>
          <TouchableOpacity style={[styles.periodButton, styles.periodButtonActive]}>
            <Text style={styles.periodTextActive}>Week</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.periodButton}>
            <Text style={styles.periodText}>Month</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.periodButton}>
            <Text style={styles.periodText}>Year</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.reportCard}>
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.cardHeader}
          >
            <Activity size={24} color="#fff" strokeWidth={2.5} />
            <Text style={styles.cardTitle}>Activity Summary</Text>
          </LinearGradient>
          <View style={styles.cardContent}>
            <MetricRow label="Meditation" value="45 mins" change={12} />
            <MetricRow label="Exercise" value="120 mins" change={8} />
            <MetricRow label="Sleep duration" value="7.5 hrs" change={-5} />
            <MetricRow label="Calories burned" value="450 kcal" change={15} />
          </View>
        </View>

        <View style={styles.reportCard}>
          <LinearGradient
            colors={['#f093fb', '#f5576c']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.cardHeader}
          >
            <Apple size={24} color="#fff" strokeWidth={2.5} />
            <Text style={styles.cardTitle}>Nutrition</Text>
          </LinearGradient>
          <View style={styles.cardContent}>
            <MetricRow label="Calories consumed" value="2000 kcal" change={0} />
            <MetricRow label="Protein" value="80g" change={10} />
            <MetricRow label="Carbs" value="250g" change={-3} />
            <MetricRow label="Fat" value="65g" change={5} />
          </View>
        </View>

        <View style={styles.reportCard}>
          <LinearGradient
            colors={['#4facfe', '#00f2fe']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.cardHeader}
          >
            <Droplets size={24} color="#fff" strokeWidth={2.5} />
            <Text style={styles.cardTitle}>Hydration</Text>
          </LinearGradient>
          <View style={styles.cardContent}>
            <MetricRow label="Water intake" value="2.5 L" change={20} />
            <MetricRow label="Daily goal completion" value="125%" />
          </View>
        </View>

        <View style={styles.reportCard}>
          <LinearGradient
            colors={['#43e97b', '#38f9d7']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.cardHeader}
          >
            <Heart size={24} color="#fff" strokeWidth={2.5} />
            <Text style={styles.cardTitle}>Health Metrics</Text>
          </LinearGradient>
          <View style={styles.cardContent}>
            <MetricRow label="Average heart rate" value="72 bpm" change={0} />
            <MetricRow label="Steps" value="8,500" change={12} />
            <MetricRow label="Active minutes" value="45 mins" change={8} />
          </View>
        </View>

        <TouchableOpacity style={styles.exportButton}>
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{ padding: 16, alignItems: 'center' }}
          >
            <Text style={styles.exportButtonText}>Export Full Report</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  headerGradient: {
    paddingBottom: 20,
  },
  headerContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  headerSubtitle: {
    fontSize: 15,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  content: {
    flex: 1,
    padding: 16,
    marginTop: -12,
    backgroundColor: '#f5f5f5',
  },
  periodSelector: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 4,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 8,
  },
  periodButtonActive: {
    backgroundColor: '#1976D2',
  },
  periodText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  periodTextActive: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  reportCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    paddingVertical: 20,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
  cardContent: {
    padding: 16,
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  metricLabel: {
    fontSize: 14,
    color: '#666',
  },
  metricValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  metricValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  changeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  changeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  exportButton: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 32,
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  exportButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
