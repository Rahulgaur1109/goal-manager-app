/**
 * Type definitions for the Goal Manager App.
 */

// Represents a single goal item
export interface Goal {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}
