import { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity, TextInput, Modal } from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, Plus, Search, Trash2, Edit } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const mealTypes = ['Breakfast', 'Snacks', 'Lunch', 'Dinner'];

interface Food {
  id: string;
  name: string;
  protein_g: number;
  fat_g: number;
  fiber_g: number;
  carbs_g: number;
  calories: number;
  serving_size: string;
  category: string;
}

interface MealPlanEntry {
  id: string;
  meal_type: string;
  servings: number;
  foods: Food;
}

export default function MealPlanScreen() {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [mealPlans, setMealPlans] = useState<Record<string, MealPlanEntry[]>>({});
  const [showFoodSearch, setShowFoodSearch] = useState(false);
  const [selectedMealType, setSelectedMealType] = useState('');
  const [availableFoods, setAvailableFoods] = useState<Food[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [targetCalories, setTargetCalories] = useState(2000);
  const { user } = useAuth();

  useEffect(() => {
    loadMealPlans();
    loadAvailableFoods();
  }, [selectedDay]);

  const loadMealPlans = async () => {
    if (!user) return;

    const { data } = await supabase
      .from('user_meal_plans')
      .select('*, foods(*)')
      .eq('user_id', user.id)
      .eq('day_of_week', selectedDay.toLowerCase());

    if (data) {
      const grouped: Record<string, MealPlanEntry[]> = {};
      data.forEach((entry: any) => {
        const mealType = entry.meal_type.charAt(0).toUpperCase() + entry.meal_type.slice(1);
        if (!grouped[mealType]) {
          grouped[mealType] = [];
        }
        grouped[mealType].push(entry);
      });
      setMealPlans(grouped);
    }
  };

  const loadAvailableFoods = async () => {
    const { data } = await supabase
      .from('foods')
      .select('*')
      .order('name');

    if (data) {
      setAvailableFoods(data);
    }
  };

  const addFoodToMeal = async (food: Food) => {
    if (!user) return;

    await supabase.from('user_meal_plans').insert({
      user_id: user.id,
      day_of_week: selectedDay.toLowerCase(),
      meal_type: selectedMealType.toLowerCase(),
      food_id: food.id,
      servings: 1,
    });

    setShowFoodSearch(false);
    loadMealPlans();
  };

  const updateServings = async (entryId: string, servings: number) => {
    await supabase
      .from('user_meal_plans')
      .update({ servings })
      .eq('id', entryId);

    loadMealPlans();
  };

  const deleteMealEntry = async (entryId: string) => {
    await supabase
      .from('user_meal_plans')
      .delete()
      .eq('id', entryId);

    loadMealPlans();
  };

  const openFoodSearch = (mealType: string) => {
    setSelectedMealType(mealType);
    setShowFoodSearch(true);
  };

  const filteredFoods = availableFoods.filter((food) =>
    food.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    food.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const calculateTotals = () => {
    let totals = {
      protein: 0,
      fat: 0,
      fiber: 0,
      carbs: 0,
      calories: 0,
    };

    Object.values(mealPlans).forEach((meals) => {
      meals.forEach((meal) => {
        totals.protein += (meal.foods.protein_g || 0) * meal.servings;
        totals.fat += (meal.foods.fat_g || 0) * meal.servings;
        totals.fiber += (meal.foods.fiber_g || 0) * meal.servings;
        totals.carbs += (meal.foods.carbs_g || 0) * meal.servings;
        totals.calories += (meal.foods.calories || 0) * meal.servings;
      });
    });

    return totals;
  };

  const totals = calculateTotals();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#1976D2" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Meal Plan</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.macroCard}>
          <Text style={styles.macroTitle}>Daily Nutrition Summary</Text>
          <View style={styles.macroGrid}>
            <View style={styles.macroItem}>
              <Text style={styles.macroValue}>{Math.round(totals.protein)}g</Text>
              <Text style={styles.macroLabel}>Protein</Text>
            </View>
            <View style={styles.macroItem}>
              <Text style={styles.macroValue}>{Math.round(totals.fat)}g</Text>
              <Text style={styles.macroLabel}>Fat</Text>
            </View>
            <View style={styles.macroItem}>
              <Text style={styles.macroValue}>{Math.round(totals.fiber)}g</Text>
              <Text style={styles.macroLabel}>Fiber</Text>
            </View>
            <View style={styles.macroItem}>
              <Text style={styles.macroValue}>{Math.round(totals.carbs)}g</Text>
              <Text style={styles.macroLabel}>Carbs</Text>
            </View>
          </View>
          <View style={styles.calorieSection}>
            <Text style={styles.calorieLabel}>Total Calories</Text>
            <Text style={styles.calorieValue}>{Math.round(totals.calories)} / {targetCalories} kcal</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Select Day</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.daysScroll}
          contentContainerStyle={styles.daysContainer}
        >
          {days.map((day) => (
            <TouchableOpacity
              key={day}
              style={[styles.dayChip, selectedDay === day && styles.dayChipActive]}
              onPress={() => setSelectedDay(day)}
            >
              <Text style={[styles.dayText, selectedDay === day && styles.dayTextActive]}>
                {day}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>Meal Schedule</Text>

        {mealTypes.map((mealType) => (
          <View key={mealType} style={styles.mealSection}>
            <View style={styles.mealHeader}>
              <Text style={styles.mealTypeTitle}>{mealType}</Text>
              <TouchableOpacity
                style={styles.addMealButton}
                onPress={() => openFoodSearch(mealType)}
              >
                <Plus size={18} color="#1976D2" />
              </TouchableOpacity>
            </View>

            <View style={styles.mealTable}>
              {(!mealPlans[mealType] || mealPlans[mealType].length === 0) ? (
                <View style={styles.emptyMeal}>
                  <Text style={styles.emptyMealText}>No items added</Text>
                </View>
              ) : (
                mealPlans[mealType].map((entry) => (
                  <View key={entry.id} style={styles.mealRow}>
                    <View style={styles.mealInfo}>
                      <Text style={styles.foodName}>{entry.foods.name}</Text>
                      <Text style={styles.foodDetails}>
                        P: {Math.round(entry.foods.protein_g * entry.servings)}g •
                        F: {Math.round(entry.foods.fat_g * entry.servings)}g •
                        C: {Math.round(entry.foods.carbs_g * entry.servings)}g •
                        {Math.round(entry.foods.calories * entry.servings)} cal
                      </Text>
                    </View>
                    <View style={styles.mealActions}>
                      <View style={styles.servingControl}>
                        <Text style={styles.servingLabel}>Servings:</Text>
                        <TextInput
                          style={styles.servingInput}
                          value={entry.servings.toString()}
                          keyboardType="numeric"
                          onChangeText={(text) => {
                            const servings = parseFloat(text) || 1;
                            updateServings(entry.id, servings);
                          }}
                        />
                      </View>
                      <TouchableOpacity
                        style={styles.deleteButton}
                        onPress={() => deleteMealEntry(entry.id)}
                      >
                        <Trash2 size={18} color="#e53935" />
                      </TouchableOpacity>
                    </View>
                  </View>
                ))
              )}
            </View>
          </View>
        ))}
      </ScrollView>

      <Modal visible={showFoodSearch} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add Food to {selectedMealType}</Text>
              <TouchableOpacity onPress={() => setShowFoodSearch(false)}>
                <Text style={styles.closeButton}>Close</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.searchContainer}>
              <Search size={20} color="#999" />
              <TextInput
                style={styles.searchInput}
                placeholder="Search foods by name or category..."
                placeholderTextColor="#999"
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>

            <ScrollView style={styles.foodList}>
              {filteredFoods.map((food) => (
                <TouchableOpacity
                  key={food.id}
                  style={styles.foodCard}
                  onPress={() => addFoodToMeal(food)}
                >
                  <View style={styles.foodCardHeader}>
                    <Text style={styles.foodCardName}>{food.name}</Text>
                    <Text style={styles.foodCategory}>{food.category}</Text>
                  </View>
                  <View style={styles.foodNutrition}>
                    <View style={styles.nutritionItem}>
                      <Text style={styles.nutritionLabel}>Protein</Text>
                      <Text style={styles.nutritionValue}>{food.protein_g}g</Text>
                    </View>
                    <View style={styles.nutritionItem}>
                      <Text style={styles.nutritionLabel}>Fat</Text>
                      <Text style={styles.nutritionValue}>{food.fat_g}g</Text>
                    </View>
                    <View style={styles.nutritionItem}>
                      <Text style={styles.nutritionLabel}>Fiber</Text>
                      <Text style={styles.nutritionValue}>{food.fiber_g}g</Text>
                    </View>
                    <View style={styles.nutritionItem}>
                      <Text style={styles.nutritionLabel}>Carbs</Text>
                      <Text style={styles.nutritionValue}>{food.carbs_g}g</Text>
                    </View>
                  </View>
                  <Text style={styles.foodCalories}>{food.calories} cal per {food.serving_size}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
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
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  macroCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  macroTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  macroGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  macroItem: {
    flex: 1,
    minWidth: '22%',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 8,
  },
  macroValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1976D2',
    marginBottom: 4,
  },
  macroLabel: {
    fontSize: 12,
    color: '#666',
  },
  calorieSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  calorieLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  calorieValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4CAF50',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  daysScroll: {
    maxHeight: 50,
    marginBottom: 24,
  },
  daysContainer: {
    gap: 8,
  },
  dayChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  dayChipActive: {
    backgroundColor: '#1976D2',
    borderColor: '#1976D2',
  },
  dayText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  dayTextActive: {
    color: '#fff',
  },
  mealSection: {
    marginBottom: 20,
  },
  mealHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  mealTypeTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  addMealButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mealTable: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  emptyMeal: {
    paddingVertical: 32,
    alignItems: 'center',
  },
  emptyMealText: {
    fontSize: 14,
    color: '#999',
  },
  mealRow: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  mealInfo: {
    marginBottom: 12,
  },
  foodName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  foodDetails: {
    fontSize: 12,
    color: '#666',
  },
  mealActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  servingControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  servingLabel: {
    fontSize: 13,
    color: '#666',
  },
  servingInput: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
    fontSize: 14,
    color: '#1a1a1a',
    width: 60,
    textAlign: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  deleteButton: {
    padding: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: '85%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  closeButton: {
    fontSize: 16,
    color: '#1976D2',
    fontWeight: '600',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 16,
    backgroundColor: '#f5f5f5',
    margin: 16,
    borderRadius: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#1a1a1a',
  },
  foodList: {
    flex: 1,
    padding: 16,
  },
  foodCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  foodCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  foodCardName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    flex: 1,
  },
  foodCategory: {
    fontSize: 12,
    color: '#1976D2',
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  foodNutrition: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  nutritionItem: {
    alignItems: 'center',
  },
  nutritionLabel: {
    fontSize: 11,
    color: '#666',
    marginBottom: 2,
  },
  nutritionValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  foodCalories: {
    fontSize: 13,
    color: '#4CAF50',
    fontWeight: '600',
  },
});
