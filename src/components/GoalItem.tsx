import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { Goal } from '../types';
import Colors from '../constants/colors';

/**
 * Props for the GoalItem component.
 * Each callback receives the goal's id to identify which goal to act on.
 */
interface GoalItemProps {
  goal: Goal;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, newText: string) => void;
}

/**
 * GoalItem — Renders a single goal card with:
 *  • Checkbox to toggle completion
 *  • Goal text (or inline edit input)
 *  • Edit / Save, and Delete action buttons
 */
const GoalItem: React.FC<GoalItemProps> = ({
  goal,
  onToggle,
  onDelete,
  onUpdate,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(goal.text);

  // Save the edited goal text
  const handleSave = () => {
    const trimmed = editText.trim();
    if (!trimmed) {
      Alert.alert('Empty Goal', 'Goal text cannot be empty.');
      return;
    }
    onUpdate(goal.id, trimmed);
    setIsEditing(false);
  };

  // Cancel editing and revert text
  const handleCancel = () => {
    setEditText(goal.text);
    setIsEditing(false);
  };

  // Confirm before deleting
  const handleDelete = () => {
    Alert.alert('Delete Goal', 'Are you sure you want to delete this goal?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => onDelete(goal.id) },
    ]);
  };

  return (
    <View style={[styles.card, goal.completed && styles.cardCompleted]}>
      {/* Top row: checkbox + goal text */}
      <View style={styles.topRow}>
        {/* Completion toggle (checkbox) */}
        <TouchableOpacity
          style={[styles.checkbox, goal.completed && styles.checkboxDone]}
          onPress={() => onToggle(goal.id)}
          activeOpacity={0.7}
        >
          {goal.completed && <Text style={styles.checkmark}>✓</Text>}
        </TouchableOpacity>

        {/* Goal text or inline edit input */}
        {isEditing ? (
          <TextInput
            style={styles.editInput}
            value={editText}
            onChangeText={setEditText}
            autoFocus
            onSubmitEditing={handleSave}
            returnKeyType="done"
          />
        ) : (
          <View style={styles.textContainer}>
            <Text
              style={[styles.goalText, goal.completed && styles.goalTextDone]}
              numberOfLines={3}
            >
              {goal.text}
            </Text>
            {/* Status badge */}
            <View
              style={[
                styles.statusBadge,
                goal.completed ? styles.statusDone : styles.statusPending,
              ]}
            >
              <Text
                style={[
                  styles.statusText,
                  goal.completed
                    ? styles.statusTextDone
                    : styles.statusTextPending,
                ]}
              >
                {goal.completed ? 'Completed' : 'Pending'}
              </Text>
            </View>
          </View>
        )}
      </View>

      {/* Action buttons row */}
      <View style={styles.actions}>
        {isEditing ? (
          <>
            <TouchableOpacity
              style={[styles.actionBtn, styles.saveBtn]}
              onPress={handleSave}
              activeOpacity={0.7}
            >
              <Text style={styles.saveBtnText}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionBtn, styles.cancelBtn]}
              onPress={handleCancel}
              activeOpacity={0.7}
            >
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            {/* Only allow editing if goal is not completed */}
            {!goal.completed && (
              <TouchableOpacity
                style={[styles.actionBtn, styles.editBtn]}
                onPress={() => setIsEditing(true)}
                activeOpacity={0.7}
              >
                <Text style={styles.editBtnText}>✎ Edit</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              style={[styles.actionBtn, styles.toggleBtn]}
              onPress={() => onToggle(goal.id)}
              activeOpacity={0.7}
            >
              <Text style={styles.toggleBtnText}>
                {goal.completed ? '↩ Undo' : '✓ Done'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionBtn, styles.deleteBtn]}
              onPress={handleDelete}
              activeOpacity={0.7}
            >
              <Text style={styles.deleteBtnText}>✕ Delete</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    // Subtle shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardCompleted: {
    backgroundColor: Colors.successLight,
    borderColor: Colors.success,
    opacity: 0.85,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  // Checkbox styles
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxDone: {
    backgroundColor: Colors.success,
    borderColor: Colors.success,
  },
  checkmark: {
    color: Colors.white,
    fontWeight: '700',
    fontSize: 14,
  },
  // Text area
  textContainer: {
    flex: 1,
    gap: 6,
  },
  goalText: {
    fontSize: 16,
    color: Colors.textPrimary,
    lineHeight: 22,
  },
  goalTextDone: {
    textDecorationLine: 'line-through',
    color: Colors.completedText,
  },
  // Status badge
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
  },
  statusDone: {
    backgroundColor: Colors.successLight,
  },
  statusPending: {
    backgroundColor: Colors.warningLight,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  statusTextDone: {
    color: Colors.success,
  },
  statusTextPending: {
    color: Colors.warning,
  },
  // Edit input
  editInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
    color: Colors.textPrimary,
    backgroundColor: Colors.primaryLight,
  },
  // Action buttons
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
    gap: 8,
  },
  actionBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  editBtn: {
    backgroundColor: Colors.primaryLight,
  },
  editBtnText: {
    color: Colors.primary,
    fontWeight: '600',
    fontSize: 13,
  },
  toggleBtn: {
    backgroundColor: Colors.successLight,
  },
  toggleBtnText: {
    color: Colors.success,
    fontWeight: '600',
    fontSize: 13,
  },
  deleteBtn: {
    backgroundColor: Colors.dangerLight,
  },
  deleteBtnText: {
    color: Colors.danger,
    fontWeight: '600',
    fontSize: 13,
  },
  saveBtn: {
    backgroundColor: Colors.success,
  },
  saveBtnText: {
    color: Colors.white,
    fontWeight: '700',
    fontSize: 13,
  },
  cancelBtn: {
    backgroundColor: Colors.overlay,
  },
  cancelBtnText: {
    color: Colors.textSecondary,
    fontWeight: '600',
    fontSize: 13,
  },
});

export default GoalItem;
