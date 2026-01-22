import { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity, Linking, Image } from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, Check, Headphones } from 'lucide-react-native';
import { supabase } from '@/lib/supabase';
import { LinearGradient } from 'expo-linear-gradient';

const SUPPORT_WHATSAPP = '919159411698';

interface CoachPackage {
  id: string;
  package_name: string;
  description: string;
  price: number;
  duration_months: number;
  features: string[];
  is_popular: boolean;
}

export default function CoachScreen() {
  const [packages, setPackages] = useState<CoachPackage[]>([]);

  useEffect(() => {
    loadPackages();
  }, []);

  const loadPackages = async () => {
    const { data } = await supabase.from('coach_packages').select('*');
    if (data) {
      setPackages(data);
    }
  };

  const openWhatsApp = () => {
    Linking.openURL(`https://wa.me/${SUPPORT_WHATSAPP}?text=Hello! I would like to speak with an expert about coaching.`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#2196F3" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Get A Coach</Text>
        <TouchableOpacity style={styles.expertButton} onPress={openWhatsApp}>
          <Headphones size={18} color="#fff" />
          <Text style={styles.expertButtonText}>Talk to an expert</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.packageCard}>
          <View style={styles.popularBadge}>
            <Text style={styles.popularText}>Most Popular</Text>
          </View>

          <LinearGradient
            colors={['#7B5FB8', '#9D7DCE']}
            style={styles.packageHeader}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.packageHeaderContent}>
              <Text style={styles.packageTitle}>Fitness &{'\n'}Nutrition</Text>
              <Text style={styles.emiLabel}>• NO COST EMI available</Text>
              <Text style={styles.price}>• Packages start from ₹1866/month</Text>
            </View>
          </LinearGradient>

          <View style={styles.featuresList}>
            <FeatureItem text="Select From Internationally Certified Coaches" />
            <FeatureItem text="Personalised Diet and Workout Plans" />
            <FeatureItem text="Weekly Monitoring" />
            <FeatureItem text="Regular Plan Improvisation as per your Progress" />
          </View>

          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={styles.outlineButton}
              onPress={() => router.push('/coach/list')}
            >
              <Text style={styles.outlineButtonText}>Know More</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => router.push('/coach/list')}
            >
              <Text style={styles.primaryButtonText}>See Coaches</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.packageCard}>
          <LinearGradient
            colors={['#8B9467', '#A5AD7F']}
            style={styles.packageHeader}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.packageHeaderContent}>
              <Text style={styles.packageTitle}>Personal{'\n'}Training</Text>
              <Text style={styles.emiLabel}>• NO COST EMI available</Text>
              <Text style={styles.price}>• Packages start from ₹5999/month</Text>
            </View>
            <View style={styles.trainingBadges}>
              <View style={styles.trainingBadge}>
                <Text style={styles.trainingBadgeText}>More...</Text>
              </View>
              <View style={styles.trainingBadge}>
                <Text style={styles.trainingBadgeText}>Boxing</Text>
              </View>
              <View style={styles.trainingBadge}>
                <Text style={styles.trainingBadgeText}>Zumba</Text>
              </View>
              <View style={styles.trainingBadge}>
                <Text style={styles.trainingBadgeText}>Yoga</Text>
              </View>
            </View>
          </LinearGradient>

          <View style={styles.featuresList}>
            <FeatureItem text="1:1 Online  Workout Session" />
            <FeatureItem text="5 days a week sessions - 45 minutes each." />
            <FeatureItem text="Select from over 150 Certified Coaches" />
            <FeatureItem text="Customised Plans" />
          </View>

          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={styles.outlineButton}
              onPress={() => router.push('/coach/list')}
            >
              <Text style={styles.outlineButtonText}>Know More</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => router.push('/coach/list')}
            >
              <Text style={styles.primaryButtonText}>See Coaches</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.testimonialsSection}>
          <Text style={styles.testimonialsTitle}>What people are saying</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function FeatureItem({ text }: { text: string }) {
  return (
    <View style={styles.featureItem}>
      <Check size={18} color="#2196F3" />
      <Text style={styles.featureText}>{text}</Text>
    </View>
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
    flex: 1,
    marginLeft: 12,
  },
  expertButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#2196F3',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  expertButtonText: {
    fontSize: 13,
    color: '#fff',
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  packageCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 2,
    borderColor: '#2196F3',
    shadowColor: '#2196F3',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  popularBadge: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    zIndex: 10,
  },
  popularText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#fff',
  },
  packageHeader: {
    padding: 20,
    paddingBottom: 140,
    position: 'relative',
  },
  packageHeaderContent: {
    zIndex: 2,
  },
  packageTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
    lineHeight: 34,
  },
  emiLabel: {
    fontSize: 13,
    color: '#fff',
    marginBottom: 4,
  },
  price: {
    fontSize: 13,
    color: '#fff',
  },
  trainingBadges: {
    position: 'absolute',
    right: 20,
    top: 100,
    gap: 8,
    zIndex: 2,
  },
  trainingBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    alignSelf: 'flex-end',
  },
  trainingBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  featuresList: {
    padding: 20,
    paddingBottom: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  featureText: {
    fontSize: 13,
    color: '#666',
    marginLeft: 8,
    flex: 1,
    lineHeight: 20,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  outlineButton: {
    flex: 1,
    borderWidth: 2,
    borderColor: '#2196F3',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  outlineButtonText: {
    color: '#2196F3',
    fontSize: 14,
    fontWeight: '600',
  },
  primaryButton: {
    flex: 1,
    backgroundColor: '#2196F3',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  testimonialsSection: {
    paddingVertical: 24,
  },
  testimonialsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginLeft: 4,
  },
});
