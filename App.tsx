import React, { useState, useEffect, useCallback } from 'react';
import { StyleSheet, View, Text, SafeAreaView, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';

import GoalInput from './src/components/GoalInput';
import GoalList from './src/components/GoalList';
import Colors from './src/constants/colors';
import { Goal } from './src/types';

// AsyncStorage key for persisting goals
const STORAGE_KEY = '@goal_manager_goals';

/**
 * App — Root component for the Goal Manager App.
 *
 * Manages all goal state (CRUD) and persists data with AsyncStorage.
 * State flows down to child components via props.
 */
export default function App() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // ─── Load goals from AsyncStorage on app start ───
  useEffect(() => {
    const loadGoals = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          setGoals(JSON.parse(stored));
        }
      } catch (error) {
        console.warn('Failed to load goals from storage:', error);
      } finally {
        setIsLoaded(true);
      }
    };
    loadGoals();
  }, []);

  // ─── Persist goals to AsyncStorage whenever they change ───
  useEffect(() => {
    // Only save after the initial load is complete
    if (!isLoaded) return;

    const saveGoals = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
      } catch (error) {
        console.warn('Failed to save goals to storage:', error);
      }
    };
    saveGoals();
  }, [goals, isLoaded]);

  // ─── CREATE: Add a new goal ───
  const handleAddGoal = useCallback((text: string) => {
    const newGoal: Goal = {
      id: Date.now().toString() + Math.random().toString(36).slice(2, 9),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setGoals((prev) => [newGoal, ...prev]); // newest first
  }, []);

  // ─── UPDATE: Edit the text of an existing goal ───
  const handleUpdateGoal = useCallback((id: string, newText: string) => {
    setGoals((prev) =>
      prev.map((g) => (g.id === id ? { ...g, text: newText } : g))
    );
  }, []);

  // ─── TOGGLE: Mark a goal as completed / pending ───
  const handleToggleGoal = useCallback((id: string) => {
    setGoals((prev) =>
      prev.map((g) => (g.id === id ? { ...g, completed: !g.completed } : g))
    );
  }, []);

  // ─── DELETE: Remove a goal from the list ───
  const handleDeleteGoal = useCallback((id: string) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
  }, []);

  // Compute summary stats
  const completedCount = goals.filter((g) => g.completed).length;
  const pendingCount = goals.length - completedCount;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <View style={styles.container}>
        {/* ── Header ── */}
        <View style={styles.header}>
          <Text style={styles.title}>🎯 Goal Manager</Text>
          <Text style={styles.subtitle}>
            Stay focused, achieve your goals
          </Text>
        </View>

        {/* ── Stats bar ── */}
        {goals.length > 0 && (
          <View style={styles.statsRow}>
            <View style={[styles.statBadge, styles.statTotal]}>
              <Text style={styles.statNumber}>{goals.length}</Text>
              <Text style={styles.statLabel}>Total</Text>
            </View>
            <View style={[styles.statBadge, styles.statPending]}>
              <Text style={styles.statNumber}>{pendingCount}</Text>
              <Text style={styles.statLabel}>Pending</Text>
            </View>
            <View style={[styles.statBadge, styles.statDone]}>
              <Text style={styles.statNumber}>{completedCount}</Text>
              <Text style={styles.statLabel}>Done</Text>
            </View>
          </View>
        )}

        {/* ── Goal input ── */}
        <GoalInput onAddGoal={handleAddGoal} />

        {/* ── Goal list ── */}
        <GoalList
          goals={goals}
          onToggle={handleToggleGoal}
          onDelete={handleDeleteGoal}
          onUpdate={handleUpdateGoal}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 40 : 10,
  },
  // Header
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  // Stats row
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  statBadge: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 12,
  },
  statTotal: {
    backgroundColor: Colors.primaryLight,
  },
  statPending: {
    backgroundColor: Colors.warningLight,
  },
  statDone: {
    backgroundColor: Colors.successLight,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
});
