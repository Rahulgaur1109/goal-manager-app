import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Alert,
} from 'react-native';
import Colors from '../constants/colors';

/**
 * Props for the GoalInput component.
 * @param onAddGoal - Callback fired when the user submits a new goal.
 */
interface GoalInputProps {
  onAddGoal: (text: string) => void;
}

/**
 * GoalInput — Renders a text input and an "Add" button.
 * Handles its own local input state and validates before submitting.
 */
const GoalInput: React.FC<GoalInputProps> = ({ onAddGoal }) => {
  const [text, setText] = useState('');

  // Handle pressing the Add button
  const handleAdd = () => {
    const trimmed = text.trim();
    if (!trimmed) {
      Alert.alert('Empty Goal', 'Please enter a goal before adding.');
      return;
    }
    onAddGoal(trimmed);
    setText(''); // Clear input after adding
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Enter a new goal..."
        placeholderTextColor={Colors.textMuted}
        value={text}
        onChangeText={setText}
        onSubmitEditing={handleAdd} // Allow pressing "return" to add
        returnKeyType="done"
      />
      <TouchableOpacity
        style={styles.addButton}
        onPress={handleAdd}
        activeOpacity={0.8}
      >
        <Text style={styles.addButtonText}>+ Add</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: Colors.textPrimary,
  },
  addButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 12,
  },
  addButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
});

export default GoalInput;
