import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { ChevronLeft } from 'lucide-react-native';

export default function TermsAndConditionsScreen() {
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
          <Text style={styles.headerTitle}>Terms & Conditions</Text>
          <View style={styles.placeholder} />
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <Text style={styles.lastUpdated}>Last Updated: January 2026</Text>

        <Text style={styles.sectionTitle}>1. Acceptance of Terms</Text>
        <Text style={styles.paragraph}>
          By accessing and using the Revive Out application, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to these terms, please do not use our services.
        </Text>

        <Text style={styles.sectionTitle}>2. User Accounts</Text>
        <Text style={styles.paragraph}>
          You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must immediately notify us of any unauthorized use of your account.
        </Text>

        <Text style={styles.sectionTitle}>3. Health & Fitness Information</Text>
        <Text style={styles.paragraph}>
          The information provided through Revive Out is for general informational purposes only. It is not intended as medical advice, diagnosis, or treatment. Always consult with qualified healthcare professionals before starting any fitness or nutrition program.
        </Text>

        <Text style={styles.sectionTitle}>4. User Responsibilities</Text>
        <Text style={styles.paragraph}>
          You agree to use the app responsibly and not to engage in any activity that could harm the app, other users, or violate any laws. You are responsible for the accuracy of the information you provide.
        </Text>

        <Text style={styles.sectionTitle}>5. Coaching Services</Text>
        <Text style={styles.paragraph}>
          Our coaching services are provided by certified professionals. While we strive to provide the best guidance, results may vary based on individual circumstances, commitment, and adherence to programs.
        </Text>

        <Text style={styles.sectionTitle}>6. Payment Terms</Text>
        <Text style={styles.paragraph}>
          Payment for premium features and coaching services must be made as per the selected plan. Refund policies apply as per the specific terms mentioned at the time of purchase.
        </Text>

        <Text style={styles.sectionTitle}>7. Intellectual Property</Text>
        <Text style={styles.paragraph}>
          All content, features, and functionality of Revive Out are owned by us and are protected by international copyright, trademark, and other intellectual property laws.
        </Text>

        <Text style={styles.sectionTitle}>8. Privacy</Text>
        <Text style={styles.paragraph}>
          Your use of the app is also governed by our Privacy Policy. Please review our Privacy Policy to understand our practices regarding your personal information.
        </Text>

        <Text style={styles.sectionTitle}>9. Limitation of Liability</Text>
        <Text style={styles.paragraph}>
          Revive Out shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use or inability to use the service.
        </Text>

        <Text style={styles.sectionTitle}>10. Modifications</Text>
        <Text style={styles.paragraph}>
          We reserve the right to modify these terms at any time. We will notify users of any material changes. Your continued use of the app after such modifications constitutes acceptance of the updated terms.
        </Text>

        <Text style={styles.sectionTitle}>11. Termination</Text>
        <Text style={styles.paragraph}>
          We reserve the right to terminate or suspend your account at our discretion, without notice, for conduct that we believe violates these terms or is harmful to other users or our business.
        </Text>

        <Text style={styles.sectionTitle}>12. Contact Information</Text>
        <Text style={styles.paragraph}>
          If you have any questions about these Terms and Conditions, please contact us at:
        </Text>
        <Text style={styles.contactInfo}>
          Phone: +91 91594 11698{'\n'}
          Email: support@reviveout.com
        </Text>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            By using Revive Out, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.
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
  lastUpdated: {
    fontSize: 14,
    color: '#999',
    marginBottom: 24,
    fontStyle: 'italic',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginTop: 20,
    marginBottom: 12,
  },
  paragraph: {
    fontSize: 15,
    color: '#333',
    lineHeight: 24,
    marginBottom: 16,
  },
  contactInfo: {
    fontSize: 15,
    color: '#667eea',
    lineHeight: 24,
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 16,
  },
  footer: {
    marginTop: 32,
    marginBottom: 20,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#667eea',
  },
  footerText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
    fontStyle: 'italic',
  },
});
