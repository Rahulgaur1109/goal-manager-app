import React from 'react';
import { FlatList, Text, View, StyleSheet } from 'react-native';
import { Goal } from '../types';
import GoalItem from './GoalItem';
import Colors from '../constants/colors';

/**
 * Props for the GoalList component.
 */
interface GoalListProps {
  goals: Goal[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, newText: string) => void;
}

/**
 * GoalList — Renders the scrollable list of goals using FlatList.
 * Shows an empty state message when no goals exist.
 */
const GoalList: React.FC<GoalListProps> = ({
  goals,
  onToggle,
  onDelete,
  onUpdate,
}) => {
  // Empty state when there are no goals
  if (goals.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyIcon}>🎯</Text>
        <Text style={styles.emptyTitle}>No Goals Yet</Text>
        <Text style={styles.emptySubtitle}>
          Add your first goal above to get started!
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={goals}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <GoalItem
          goal={item}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      )}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.listContent}
    />
  );
};

const styles = StyleSheet.create({
  listContent: {
    paddingBottom: 30,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 15,
    color: Colors.textMuted,
    textAlign: 'center',
  },
});

export default GoalList;
