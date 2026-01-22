import { View, Text, ScrollView, StyleSheet, SafeAreaView, Linking, Alert, Image, TouchableOpacity, TextInput } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import Logo from '@/components/Logo';
import QuickActionButton from '@/components/QuickActionButton';
import LargeActionButton from '@/components/LargeActionButton';
import DetailedActivityCard from '@/components/DetailedActivityCard';
import {
  UserCheck,
  Stethoscope,
  MessageCircle,
  Phone,
  Sparkles,
  Star,
  Quote,
  User,
  Search,
  ArrowRight,
} from 'lucide-react-native';

const SUPPORT_PHONE = '+919159411698';
const SUPPORT_WHATSAPP = '919159411698';

interface Testimonial {
  id: string;
  client_name: string;
  client_photo_url: string;
  rating: number;
  review_text: string;
  weight_lost_kg: number;
  duration_months: number;
}

export default function HomeScreen() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  useEffect(() => {
    loadTestimonials();
  }, []);

  const loadTestimonials = async () => {
    const { data } = await supabase
      .from('testimonials')
      .select('*')
      .eq('is_featured', true)
      .order('created_at', { ascending: false })
      .limit(6);

    if (data) {
      setTestimonials(data);
    }
  };

  const openWhatsApp = async () => {
    const whatsappUrl = `whatsapp://send?phone=${SUPPORT_WHATSAPP}&text=Hello, I need help with my health journey`;
    try {
      const supported = await Linking.canOpenURL(whatsappUrl);
      if (supported) {
        await Linking.openURL(whatsappUrl);
      } else {
        Alert.alert('WhatsApp not installed', 'Please install WhatsApp to use this feature');
      }
    } catch (error) {
      Alert.alert('Error', 'Could not open WhatsApp');
    }
  };

  const callExpert = async () => {
    const phoneUrl = `tel:${SUPPORT_PHONE}`;
    try {
      const supported = await Linking.canOpenURL(phoneUrl);
      if (supported) {
        await Linking.openURL(phoneUrl);
      } else {
        Alert.alert('Error', 'Cannot make phone calls on this device');
      }
    } catch (error) {
      Alert.alert('Error', 'Could not initiate call');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <View style={styles.logoContainer}>
            <Logo size={50} />
            <Text style={styles.brandName}>Revive Out</Text>
          </View>
          <View style={styles.searchContainer}>
            <Search size={18} color="#666" strokeWidth={2} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search"
              placeholderTextColor="#999"
            />
          </View>
          <TouchableOpacity style={styles.profileButton} onPress={() => router.push('/profile')}>
            <User size={24} color="#1a1a1a" strokeWidth={2} />
          </TouchableOpacity>
        </View>

        <View style={styles.quickActions}>
          <QuickActionButton
            title="Coach up"
            icon={UserCheck}
            onPress={() => router.push('/coach')}
            gradientColors={['#7c6fd6', '#5a4db8']}
          />
          <QuickActionButton
            title="Doctor"
            icon={Stethoscope}
            onPress={() => router.push('/doctor')}
            gradientColors={['#f36d9a', '#e5598a']}
          />
          <QuickActionButton
            title="Chat"
            icon={MessageCircle}
            onPress={() => router.push('/chat')}
            gradientColors={['#4fc3f7', '#29b6f6']}
          />
          <QuickActionButton
            title="Expert"
            icon={Phone}
            onPress={callExpert}
            gradientColors={['#4cefaf', '#26de81']}
          />
        </View>

        <View style={styles.section}>
          <TouchableOpacity
            style={styles.activityCard}
            onPress={() => router.push('/meditation')}
          >
            <Image
              source={{ uri: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=400' }}
              style={styles.activityImage}
              resizeMode="cover"
            />
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Meditation</Text>
              <View style={styles.activityButton}>
                <Text style={styles.activityButtonText}>Start Session</Text>
                <ArrowRight size={14} color="#2196F3" strokeWidth={2.5} />
              </View>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <TouchableOpacity
            style={styles.activityCard}
            onPress={() => router.push('/exercise')}
          >
            <Image
              source={{ uri: 'https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=400' }}
              style={styles.activityImage}
              resizeMode="cover"
            />
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Exercise</Text>
              <View style={styles.activityButton}>
                <Text style={styles.activityButtonText}>View Workouts</Text>
                <ArrowRight size={14} color="#2196F3" strokeWidth={2.5} />
              </View>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <TouchableOpacity
            style={styles.activityCard}
            onPress={() => router.push('/meal-plan')}
          >
            <Image
              source={{ uri: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400' }}
              style={styles.activityImage}
              resizeMode="cover"
            />
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Meal Plan</Text>
              <View style={styles.activityButton}>
                <Text style={styles.activityButtonText}>View Plans</Text>
                <ArrowRight size={14} color="#2196F3" strokeWidth={2.5} />
              </View>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <TouchableOpacity
            style={styles.activityCard}
            onPress={() => router.push('/health-sync')}
          >
            <Image
              source={{ uri: 'https://images.pexels.com/photos/3822906/pexels-photo-3822906.jpeg?auto=compress&cs=tinysrgb&w=400' }}
              style={styles.activityImage}
              resizeMode="cover"
            />
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Health Sync</Text>
              <View style={styles.activityButton}>
                <Text style={styles.activityButtonText}>Connect Device</Text>
                <ArrowRight size={14} color="#2196F3" strokeWidth={2.5} />
              </View>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <TouchableOpacity
            style={styles.activityCard}
            onPress={() => router.push('/sleep')}
          >
            <Image
              source={{ uri: 'https://images.pexels.com/photos/271897/pexels-photo-271897.jpeg?auto=compress&cs=tinysrgb&w=400' }}
              style={styles.activityImage}
              resizeMode="cover"
            />
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Sleep</Text>
              <View style={styles.activityButton}>
                <Text style={styles.activityButtonText}>Track Sleep</Text>
                <ArrowRight size={14} color="#2196F3" strokeWidth={2.5} />
              </View>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <TouchableOpacity
            style={styles.activityCard}
            onPress={() => router.push('/water')}
          >
            <Image
              source={{ uri: 'https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg?auto=compress&cs=tinysrgb&w=400' }}
              style={styles.activityImage}
              resizeMode="cover"
            />
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Water</Text>
              <View style={styles.activityButton}>
                <Text style={styles.activityButtonText}>Track Intake</Text>
                <ArrowRight size={14} color="#2196F3" strokeWidth={2.5} />
              </View>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.communitySection}>
          <View style={styles.communitySectionHeader}>
            <Text style={styles.communitySectionTitle}>Community Transformations</Text>
            <Text style={styles.communitySectionSubtitle}>Real people, Real results</Text>
          </View>

          <View style={styles.communityGrid}>
            {testimonials.map((testimonial) => (
              <View key={testimonial.id} style={styles.communityCard}>
                <Image
                  source={{ uri: testimonial.client_photo_url }}
                  style={styles.communityPhoto}
                  resizeMode="cover"
                />
                <LinearGradient
                  colors={['transparent', 'rgba(0,0,0,0.8)']}
                  style={styles.communityOverlay}
                >
                  <Text style={styles.communityName}>{testimonial.client_name}</Text>
                  {testimonial.weight_lost_kg > 0 && (
                    <View style={styles.communityBadge}>
                      <Sparkles size={12} color="#FFD700" strokeWidth={2} />
                      <Text style={styles.communityBadgeText}>
                        -{testimonial.weight_lost_kg}kg
                      </Text>
                    </View>
                  )}
                  <View style={styles.communityRating}>
                    {[...Array(5)].map((_, index) => (
                      <Star
                        key={index}
                        size={10}
                        color="#FFD700"
                        fill={index < Math.floor(testimonial.rating) ? "#FFD700" : "transparent"}
                        strokeWidth={2}
                      />
                    ))}
                  </View>
                  <Text style={styles.communityReview} numberOfLines={2}>
                    {testimonial.review_text}
                  </Text>
                </LinearGradient>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Success Stories</Text>
            <Text style={styles.sectionSubtitle}>Real transformations from our community</Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.testimonialsScroll}
          >
            {testimonials.map((testimonial) => (
              <View key={testimonial.id} style={styles.testimonialCard}>
                <LinearGradient
                  colors={['#667eea', '#764ba2']}
                  style={styles.testimonialGradient}
                >
                  <View style={styles.testimonialHeader}>
                    <Image
                      source={{ uri: testimonial.client_photo_url }}
                      style={styles.testimonialPhoto}
                    />
                    <View style={styles.testimonialInfo}>
                      <Text style={styles.testimonialName}>{testimonial.client_name}</Text>
                      <View style={styles.ratingContainer}>
                        {[...Array(5)].map((_, index) => (
                          <Star
                            key={index}
                            size={14}
                            color="#FFD700"
                            fill={index < Math.floor(testimonial.rating) ? "#FFD700" : "transparent"}
                            strokeWidth={2}
                          />
                        ))}
                      </View>
                    </View>
                  </View>

                  <View style={styles.quoteContainer}>
                    <Quote size={24} color="rgba(255,255,255,0.3)" />
                  </View>

                  <Text style={styles.testimonialText} numberOfLines={4}>
                    {testimonial.review_text}
                  </Text>

                  {testimonial.weight_lost_kg > 0 && (
                    <View style={styles.achievementBadge}>
                      <Text style={styles.achievementText}>
                        Lost {testimonial.weight_lost_kg}kg in {testimonial.duration_months} months
                      </Text>
                    </View>
                  )}
                </LinearGradient>
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <TouchableOpacity
            style={styles.expertContactCard}
            onPress={callExpert}
          >
            <LinearGradient
              colors={['#43e97b', '#38f9d7']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.expertContactGradient}
            >
              <View style={styles.expertContactContent}>
                <View style={styles.expertIconCircle}>
                  <Phone size={32} color="#fff" strokeWidth={2.5} />
                </View>
                <View style={styles.expertContactText}>
                  <Text style={styles.expertContactTitle}>Talk to Our Expert</Text>
                  <Text style={styles.expertContactSubtitle}>Get personalized guidance</Text>
                  <Text style={styles.expertContactPhone}>Call: +91 91594 11698</Text>
                </View>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    backgroundColor: '#fff',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brandName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2196F3',
    letterSpacing: 0.5,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    backgroundColor: '#f9f9f9',
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    color: '#1a1a1a',
    fontSize: 14,
  },
  profileButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
    paddingHorizontal: 8,
    backgroundColor: '#fff',
  },
  mainActions: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  section: {
    padding: 0,
    paddingHorizontal: 16,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
    marginTop: 8,
  },
  sectionSubtitle: {
    fontSize: 15,
    color: '#666',
    marginTop: 4,
  },
  testimonialsScroll: {
    paddingRight: 16,
  },
  testimonialCard: {
    width: 320,
    marginRight: 16,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  testimonialGradient: {
    padding: 20,
  },
  testimonialHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  testimonialPhoto: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    borderColor: '#fff',
  },
  testimonialInfo: {
    flex: 1,
  },
  testimonialName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    gap: 2,
  },
  quoteContainer: {
    position: 'absolute',
    top: 16,
    right: 16,
  },
  testimonialText: {
    fontSize: 15,
    color: '#fff',
    lineHeight: 22,
    marginBottom: 16,
  },
  achievementBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignSelf: 'flex-start',
  },
  achievementText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#fff',
  },
  expertContactCard: {
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  expertContactGradient: {
    padding: 24,
  },
  expertContactContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  expertIconCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  expertContactText: {
    flex: 1,
  },
  expertContactTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  expertContactSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 8,
  },
  expertContactPhone: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 0.5,
  },
  activityCard: {
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#2196F3',
    shadowColor: '#2196F3',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
    marginBottom: 8,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  activityImage: {
    width: 50,
    height: 50,
    borderRadius: 8,
  },
  activityContent: {
    flex: 1,
    gap: 6,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  activityButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: '#E3F2FD',
    borderWidth: 1,
    borderColor: '#2196F3',
    alignSelf: 'flex-start',
  },
  activityButtonText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#2196F3',
  },
  communitySection: {
    padding: 16,
    backgroundColor: '#f8f9fa',
  },
  communitySectionHeader: {
    marginBottom: 16,
  },
  communitySectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  communitySectionSubtitle: {
    fontSize: 15,
    color: '#666',
  },
  communityGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  communityCard: {
    width: '48%',
    height: 240,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  communityPhoto: {
    width: '100%',
    height: '100%',
  },
  communityOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    justifyContent: 'flex-end',
  },
  communityName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  communityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255, 215, 0, 0.2)',
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 8,
    alignSelf: 'flex-start',
    marginBottom: 4,
  },
  communityBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFD700',
  },
  communityRating: {
    flexDirection: 'row',
    gap: 2,
    marginBottom: 6,
  },
  communityReview: {
    fontSize: 11,
    color: '#fff',
    lineHeight: 16,
  },
});
