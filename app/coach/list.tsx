import { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, Filter } from 'lucide-react-native';
import { supabase } from '@/lib/supabase';
import CoachCard from '@/components/CoachCard';

interface Coach {
  id: string;
  name: string;
  specialization: string;
  experience_years: number;
  rating: number;
  total_clients: number;
  bio: string;
  certifications: string[];
  image_url: string;
  whatsapp_number: string;
  availability: string;
  price_per_session: number;
  is_available: boolean;
}

export default function CoachListScreen() {
  const [coaches, setCoaches] = useState<Coach[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState<'all' | 'fitness' | 'yoga' | 'nutrition'>('all');

  useEffect(() => {
    loadCoaches();
  }, []);

  const loadCoaches = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('coaches')
        .select('*')
        .eq('is_available', true)
        .order('rating', { ascending: false });

      if (error) throw error;
      if (data) {
        setCoaches(data);
      }
    } catch (error) {
      console.error('Error loading coaches:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredCoaches = coaches.filter((coach) => {
    if (filterType === 'all') return true;
    if (filterType === 'fitness') return coach.specialization.toLowerCase().includes('fitness');
    if (filterType === 'yoga') return coach.specialization.toLowerCase().includes('yoga');
    if (filterType === 'nutrition') return coach.specialization.toLowerCase().includes('nutrition');
    return true;
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#1976D2" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Our Coaches</Text>
        <TouchableOpacity>
          <Filter size={24} color="#1976D2" />
        </TouchableOpacity>
      </View>

      <View style={styles.filters}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity
            style={[styles.filterButton, filterType === 'all' && styles.filterButtonActive]}
            onPress={() => setFilterType('all')}
          >
            <Text
              style={[styles.filterButtonText, filterType === 'all' && styles.filterButtonTextActive]}
            >
              All Coaches
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterButton, filterType === 'fitness' && styles.filterButtonActive]}
            onPress={() => setFilterType('fitness')}
          >
            <Text
              style={[
                styles.filterButtonText,
                filterType === 'fitness' && styles.filterButtonTextActive,
              ]}
            >
              Fitness
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterButton, filterType === 'yoga' && styles.filterButtonActive]}
            onPress={() => setFilterType('yoga')}
          >
            <Text
              style={[styles.filterButtonText, filterType === 'yoga' && styles.filterButtonTextActive]}
            >
              Yoga
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterButton, filterType === 'nutrition' && styles.filterButtonActive]}
            onPress={() => setFilterType('nutrition')}
          >
            <Text
              style={[
                styles.filterButtonText,
                filterType === 'nutrition' && styles.filterButtonTextActive,
              ]}
            >
              Nutrition
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#1976D2" />
            <Text style={styles.loadingText}>Loading coaches...</Text>
          </View>
        ) : filteredCoaches.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No coaches available</Text>
          </View>
        ) : (
          <View style={styles.coachesList}>
            {filteredCoaches.map((coach) => (
              <CoachCard
                key={coach.id}
                id={coach.id}
                name={coach.name}
                specialization={coach.specialization}
                experienceYears={coach.experience_years}
                rating={coach.rating}
                totalClients={coach.total_clients}
                bio={coach.bio}
                certifications={coach.certifications || []}
                imageUrl={coach.image_url}
                whatsappNumber={coach.whatsapp_number}
                availability={coach.availability}
                pricePerSession={coach.price_per_session}
              />
            ))}
          </View>
        )}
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
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  filters: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginRight: 8,
  },
  filterButtonActive: {
    backgroundColor: '#1976D2',
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  filterButtonTextActive: {
    color: '#fff',
  },
  content: {
    flex: 1,
  },
  coachesList: {
    padding: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
  },
});
