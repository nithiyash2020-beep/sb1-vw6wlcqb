import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Check } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface Feature {
  text: string;
  completed?: boolean;
}

interface DetailedActivityCardProps {
  badge?: string;
  title: string;
  subtitle?: string;
  imageUrl: string;
  features: Feature[];
  bulletPoints?: string[];
  gradientColors: readonly [string, string, ...string[]];
  onKnowMore?: () => void;
  onAction?: () => void;
  actionText?: string;
}

export default function DetailedActivityCard({
  badge,
  title,
  subtitle,
  imageUrl,
  features,
  bulletPoints,
  gradientColors,
  onKnowMore,
  onAction,
  actionText = 'Get Started',
}: DetailedActivityCardProps) {
  return (
    <View style={styles.card}>
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.headerGradient}
      >
        {badge && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{badge}</Text>
          </View>
        )}
        <View style={styles.headerContent}>
          <View style={styles.textSection}>
            <Text style={styles.title}>{title}</Text>
            {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
            {bulletPoints && bulletPoints.length > 0 && (
              <View style={styles.bulletPoints}>
                {bulletPoints.map((point, index) => (
                  <Text key={index} style={styles.bulletPoint}>
                    • {point}
                  </Text>
                ))}
              </View>
            )}
          </View>
          <Image
            source={{ uri: imageUrl }}
            style={styles.headerImage}
            resizeMode="cover"
          />
        </View>
      </LinearGradient>

      <View style={styles.featuresSection}>
        {features.map((feature, index) => (
          <View key={index} style={styles.featureRow}>
            <View
              style={[
                styles.checkIcon,
                feature.completed === false && styles.checkIconIncomplete,
              ]}
            >
              <Check
                size={16}
                color={feature.completed === false ? '#ccc' : '#fff'}
                strokeWidth={3}
              />
            </View>
            <Text
              style={[
                styles.featureText,
                feature.completed === false && styles.featureTextIncomplete,
              ]}
            >
              {feature.text}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.actions}>
        {onKnowMore && (
          <TouchableOpacity style={styles.outlineButton} onPress={onKnowMore}>
            <Text style={styles.outlineButtonText}>Know more</Text>
            <View style={styles.liveDot} />
          </TouchableOpacity>
        )}
        {onAction && (
          <TouchableOpacity style={styles.primaryButton} onPress={onAction}>
            <Text style={styles.primaryButtonText}>{actionText}</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  headerGradient: {
    padding: 20,
    minHeight: 180,
  },
  badge: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textSection: {
    flex: 1,
    paddingRight: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 12,
  },
  bulletPoints: {
    gap: 4,
  },
  bulletPoint: {
    fontSize: 13,
    color: '#fff',
    lineHeight: 20,
  },
  headerImage: {
    width: 120,
    height: 140,
    borderRadius: 12,
  },
  featuresSection: {
    padding: 20,
    gap: 12,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkIconIncomplete: {
    backgroundColor: '#e0e0e0',
  },
  featureText: {
    flex: 1,
    fontSize: 15,
    color: '#333',
    lineHeight: 22,
  },
  featureTextIncomplete: {
    color: '#999',
  },
  actions: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  outlineButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#1976D2',
    gap: 8,
  },
  outlineButtonText: {
    color: '#1976D2',
    fontSize: 16,
    fontWeight: '700',
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#f44336',
  },
  primaryButton: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: '#2e7d32',
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
