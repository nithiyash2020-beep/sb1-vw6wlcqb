import { View, Text, TouchableOpacity, StyleSheet, Image, Linking, Alert } from 'react-native';
import { Star, MessageCircle, Clock, Users } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface CoachCardProps {
  id: string;
  name: string;
  specialization: string;
  experienceYears: number;
  rating: number;
  totalClients: number;
  bio: string;
  certifications: string[];
  imageUrl: string;
  whatsappNumber: string;
  availability: string;
  pricePerSession: number;
}

export default function CoachCard({
  name,
  specialization,
  experienceYears,
  rating,
  totalClients,
  bio,
  certifications,
  imageUrl,
  whatsappNumber,
  availability,
  pricePerSession,
}: CoachCardProps) {
  const openWhatsApp = async () => {
    const message = `Hello ${name}, I'm interested in your coaching services for ${specialization}. Can we discuss further?`;
    const whatsappUrl = `whatsapp://send?phone=${whatsappNumber}&text=${encodeURIComponent(message)}`;

    try {
      const supported = await Linking.canOpenURL(whatsappUrl);
      if (supported) {
        await Linking.openURL(whatsappUrl);
      } else {
        Alert.alert('WhatsApp not installed', 'Please install WhatsApp to contact the coach');
      }
    } catch (error) {
      Alert.alert('Error', 'Could not open WhatsApp');
    }
  };

  return (
    <View style={styles.card}>
      <LinearGradient
        colors={['#ffffff', '#f8f9fa']}
        style={styles.cardContent}
      >
        <View style={styles.header}>
          <Image
            source={{ uri: imageUrl }}
            style={styles.coachImage}
            resizeMode="cover"
          />
          <View style={styles.headerInfo}>
            <Text style={styles.coachName}>{name}</Text>
            <Text style={styles.specialization}>{specialization}</Text>

            <View style={styles.statsRow}>
              <View style={styles.stat}>
                <Star size={14} color="#FFA726" fill="#FFA726" />
                <Text style={styles.statText}>{rating.toFixed(1)}</Text>
              </View>
              <View style={styles.stat}>
                <Users size={14} color="#1976D2" />
                <Text style={styles.statText}>{totalClients}+ clients</Text>
              </View>
            </View>

            <View style={styles.experienceBadge}>
              <Text style={styles.experienceText}>{experienceYears} years exp.</Text>
            </View>
          </View>
        </View>

        <Text style={styles.bio} numberOfLines={2}>{bio}</Text>

        <View style={styles.certifications}>
          {certifications.slice(0, 2).map((cert, index) => (
            <View key={index} style={styles.certBadge}>
              <Text style={styles.certText}>{cert}</Text>
            </View>
          ))}
          {certifications.length > 2 && (
            <View style={styles.certBadge}>
              <Text style={styles.certText}>+{certifications.length - 2} more</Text>
            </View>
          )}
        </View>

        <View style={styles.availabilityRow}>
          <Clock size={14} color="#666" />
          <Text style={styles.availabilityText}>{availability}</Text>
        </View>

        <View style={styles.footer}>
          <View style={styles.pricing}>
            <Text style={styles.priceLabel}>Session</Text>
            <Text style={styles.price}>₹{pricePerSession}</Text>
          </View>

          <TouchableOpacity
            style={styles.whatsappButton}
            onPress={openWhatsApp}
          >
            <MessageCircle size={20} color="#fff" />
            <Text style={styles.whatsappButtonText}>Chat on WhatsApp</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardContent: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  coachImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginRight: 12,
  },
  headerInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  coachName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  specialization: {
    fontSize: 14,
    color: '#1976D2',
    marginBottom: 8,
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 8,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
  experienceBadge: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  experienceText: {
    fontSize: 12,
    color: '#1976D2',
    fontWeight: '600',
  },
  bio: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
    marginBottom: 12,
  },
  certifications: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  certBadge: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  certText: {
    fontSize: 11,
    color: '#666',
    fontWeight: '500',
  },
  availabilityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 16,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#FFF3E0',
    borderRadius: 8,
  },
  availabilityText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 12,
  },
  pricing: {
    gap: 2,
  },
  priceLabel: {
    fontSize: 12,
    color: '#999',
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2e7d32',
  },
  whatsappButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#25D366',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    shadowColor: '#25D366',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  whatsappButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
});
