import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { ChevronLeft, Heart, Shield, Users } from 'lucide-react-native';

export default function CommunityGuidelinesScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <ChevronLeft size={28} color="#fff" strokeWidth={2.5} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Community Guidelines</Text>
          <View style={styles.placeholder} />
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <View style={styles.introCard}>
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            style={styles.introGradient}
          >
            <Users size={48} color="#fff" strokeWidth={2} />
            <Text style={styles.introTitle}>Welcome to Our Community</Text>
            <Text style={styles.introText}>
              Revive Out is a supportive community dedicated to helping everyone achieve their health and fitness goals. These guidelines help us maintain a positive, respectful, and inspiring environment.
            </Text>
          </LinearGradient>
        </View>

        <View style={styles.principleCard}>
          <Heart size={32} color="#667eea" strokeWidth={2} />
          <Text style={styles.principleTitle}>Be Respectful & Supportive</Text>
          <Text style={styles.principleText}>
            Treat everyone with kindness and respect. We're all on different journeys, and what works for one person may not work for another. Celebrate successes and encourage those facing challenges.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Our Core Values</Text>

        <View style={styles.valueItem}>
          <View style={styles.valueNumber}>
            <Text style={styles.valueNumberText}>1</Text>
          </View>
          <View style={styles.valueContent}>
            <Text style={styles.valueTitle}>Respect & Inclusion</Text>
            <Text style={styles.valueText}>
              Everyone is welcome regardless of fitness level, body type, age, gender, race, or background. Discrimination, harassment, or hate speech will not be tolerated.
            </Text>
          </View>
        </View>

        <View style={styles.valueItem}>
          <View style={styles.valueNumber}>
            <Text style={styles.valueNumberText}>2</Text>
          </View>
          <View style={styles.valueContent}>
            <Text style={styles.valueTitle}>Authenticity</Text>
            <Text style={styles.valueText}>
              Share genuine experiences and progress. Avoid promoting unrealistic expectations or misleading claims about fitness products or methods.
            </Text>
          </View>
        </View>

        <View style={styles.valueItem}>
          <View style={styles.valueNumber}>
            <Text style={styles.valueNumberText}>3</Text>
          </View>
          <View style={styles.valueContent}>
            <Text style={styles.valueTitle}>Safety First</Text>
            <Text style={styles.valueText}>
              Always prioritize health and safety. Do not provide medical advice or encourage dangerous practices. Consult healthcare professionals for medical concerns.
            </Text>
          </View>
        </View>

        <View style={styles.valueItem}>
          <View style={styles.valueNumber}>
            <Text style={styles.valueNumberText}>4</Text>
          </View>
          <View style={styles.valueContent}>
            <Text style={styles.valueTitle}>Privacy Protection</Text>
            <Text style={styles.valueText}>
              Respect others' privacy. Do not share personal information or photos of others without their explicit consent.
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Prohibited Behavior</Text>

        <Text style={styles.prohibitedItem}>• Harassment, bullying, or threatening behavior</Text>
        <Text style={styles.prohibitedItem}>• Body shaming or negative comments about appearance</Text>
        <Text style={styles.prohibitedItem}>• Promoting eating disorders or unhealthy practices</Text>
        <Text style={styles.prohibitedItem}>• Spam, advertising, or self-promotion without permission</Text>
        <Text style={styles.prohibitedItem}>• Sharing false or misleading health information</Text>
        <Text style={styles.prohibitedItem}>• Posting inappropriate or offensive content</Text>
        <Text style={styles.prohibitedItem}>• Impersonating others or creating fake accounts</Text>

        <Text style={styles.sectionTitle}>Sharing Content</Text>
        <Text style={styles.paragraph}>
          When sharing your journey:
        </Text>
        <Text style={styles.bulletPoint}>✓ Be honest about your results and timeline</Text>
        <Text style={styles.bulletPoint}>✓ Credit original sources when sharing information</Text>
        <Text style={styles.bulletPoint}>✓ Use appropriate content warnings when needed</Text>
        <Text style={styles.bulletPoint}>✓ Respect intellectual property rights</Text>

        <View style={styles.reportCard}>
          <Shield size={32} color="#f5576c" strokeWidth={2} />
          <Text style={styles.reportTitle}>Report Violations</Text>
          <Text style={styles.reportText}>
            If you see content or behavior that violates these guidelines, please report it immediately. We review all reports and take appropriate action to maintain a safe community.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Consequences</Text>
        <Text style={styles.paragraph}>
          Violations of these guidelines may result in:
        </Text>
        <Text style={styles.bulletPoint}>• Warning and content removal</Text>
        <Text style={styles.bulletPoint}>• Temporary suspension of account</Text>
        <Text style={styles.bulletPoint}>• Permanent ban from the platform</Text>
        <Text style={styles.bulletPoint}>• Legal action in severe cases</Text>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            These guidelines help create a positive space where everyone can thrive. By being part of our community, you agree to follow these guidelines and help others do the same.
          </Text>
          <Text style={styles.contactInfo}>
            Questions? Contact us: support@reviveout.com
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    paddingTop: 16,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  placeholder: {
    width: 36,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
  },
  introCard: {
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  introGradient: {
    padding: 24,
    alignItems: 'center',
  },
  introTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 16,
    marginBottom: 12,
  },
  introText: {
    fontSize: 15,
    color: '#fff',
    textAlign: 'center',
    lineHeight: 22,
  },
  principleCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  principleTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginTop: 12,
    marginBottom: 8,
  },
  principleText: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginTop: 24,
    marginBottom: 16,
  },
  valueItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  valueNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#667eea',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  valueNumberText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  valueContent: {
    flex: 1,
  },
  valueTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 6,
  },
  valueText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  paragraph: {
    fontSize: 15,
    color: '#333',
    lineHeight: 24,
    marginBottom: 12,
  },
  prohibitedItem: {
    fontSize: 15,
    color: '#f5576c',
    lineHeight: 28,
    paddingLeft: 8,
    fontWeight: '500',
  },
  bulletPoint: {
    fontSize: 15,
    color: '#43e97b',
    lineHeight: 28,
    paddingLeft: 8,
    fontWeight: '500',
  },
  reportCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginTop: 24,
    marginBottom: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#f5576c',
  },
  reportTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginTop: 12,
    marginBottom: 8,
  },
  reportText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
  },
  footer: {
    marginTop: 32,
    marginBottom: 20,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 16,
  },
  footerText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
    marginBottom: 16,
  },
  contactInfo: {
    fontSize: 14,
    color: '#667eea',
    fontWeight: '600',
  },
});
