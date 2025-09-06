/**
 * CPU Scheduler - A comprehensive npm package for CPU scheduling algorithms simulation
 * 
 * This package provides implementations of various CPU scheduling algorithms including
 * FCFS, SJF, SRTF, Round Robin, Priority, MLQ, and MLFQ with detailed metrics calculation.
 * 
 * @author Rishi Tiwari
 * @version 1.0.0
 */

// Export all types
export * from './types';

// Export utility functions
export * from './utils/calculations';

// Export all implemented scheduling algorithms
export { scheduleFCFS } from './algorithms/fcfs';
export { scheduleSJF } from './algorithms/sjf';
export { scheduleSRTF } from './algorithms/srtf';
export { scheduleRoundRobin } from './algorithms/roundRobin';
export { schedulePriority } from './algorithms/priority';
export { scheduleMLQ } from './algorithms/mlq';
export { scheduleMLFQ } from './algorithms/mlfq';
