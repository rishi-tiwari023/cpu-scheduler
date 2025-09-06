import { PriorityProcess, SchedulingResult, ProcessState } from '../types';
import { 
  calculateProcessMetrics, 
  calculateAverages, 
  createGanttChart 
} from '../utils/calculations';

/**
 * Priority Scheduling Algorithm - Non-preemptive
 * 
 * Processes are executed in order of priority (lower number = higher priority).
 * Once a process starts, it runs to completion (non-preemptive).
 * 
 * @param processes - Array of priority processes to schedule
 * @returns Scheduling result with completion times, averages, and Gantt chart
 */
export function schedulePriority(processes: PriorityProcess[]): SchedulingResult {
  // Validate input
  if (!Array.isArray(processes)) {
    throw new Error('Processes must be an array');
  }
  
  if (processes.length === 0) {
    throw new Error('At least one process is required');
  }
  
  processes.forEach((process, index) => {
    if (!process || typeof process !== 'object') {
      throw new Error(`Process at index ${index} must be an object`);
    }
    
    if (typeof process.id !== 'number' || process.id < 0) {
      throw new Error(`Process at index ${index} must have a valid id (non-negative number)`);
    }
    
    if (typeof process.arrivalTime !== 'number' || process.arrivalTime < 0) {
      throw new Error(`Process at index ${index} must have a valid arrivalTime (non-negative number)`);
    }
    
    if (typeof process.burstTime !== 'number' || process.burstTime <= 0) {
      throw new Error(`Process at index ${index} must have a valid burstTime (positive number)`);
    }
    
    if (typeof process.priority !== 'number') {
      throw new Error(`Process at index ${index} must have a valid priority (number)`);
    }
  });
  
  // Check for duplicate process IDs
  const ids = processes.map(p => p.id);
  const uniqueIds = new Set(ids);
  if (ids.length !== uniqueIds.size) {
    throw new Error('Process IDs must be unique');
  }
  
  // Initialize process states
  const processStates: ProcessState[] = processes.map(process => ({
    id: process.id,
    arrivalTime: process.arrivalTime,
    burstTime: process.burstTime,
    remainingTime: process.burstTime,
    priority: process.priority,
    completionTime: 0,
    waitingTime: 0,
    turnaroundTime: 0
  }));
  
  let currentTime = 0;
  const ganttData: Array<{ processId: number; startTime: number; endTime: number }> = [];
  const completedProcesses: ProcessState[] = [];
  
  // Continue until all processes are completed
  while (completedProcesses.length < processStates.length) {
    // Find processes that have arrived and not yet completed
    const availableProcesses = processStates
      .filter(p => p.arrivalTime <= currentTime && !completedProcesses.includes(p));
    
    if (availableProcesses.length === 0) {
      // No processes available, advance time to next arrival
      const nextArrival = Math.min(
        ...processStates
          .filter(p => !completedProcesses.includes(p))
          .map(p => p.arrivalTime)
      );
      currentTime = nextArrival;
      continue;
    }
    
    // Sort by priority (lower number = higher priority), then by arrival time for ties
    const sortedProcesses = availableProcesses.sort((a, b) => {
      if (a.priority! !== b.priority!) {
        return a.priority! - b.priority!;
      }
      return a.arrivalTime - b.arrivalTime;
    });
    
    // Select the process with highest priority (lowest priority number)
    const selectedProcess = sortedProcesses[0]!;
    
    // Record start time for Gantt chart
    const startTime = currentTime;
    
    // Execute process completely (non-preemptive)
    currentTime += selectedProcess.burstTime;
    
    // Record end time for Gantt chart
    const endTime = currentTime;
    
    // Update process state
    selectedProcess.completionTime = currentTime;
    selectedProcess.turnaroundTime = currentTime - selectedProcess.arrivalTime;
    selectedProcess.waitingTime = selectedProcess.turnaroundTime - selectedProcess.burstTime;
    
    // Mark as completed
    completedProcesses.push(selectedProcess);
    
    // Add to Gantt chart
    ganttData.push({
      processId: selectedProcess.id,
      startTime,
      endTime
    });
  }
  
  // Convert to ProcessResult format
  const processResults = processStates.map(state => calculateProcessMetrics({
    id: state.id,
    arrivalTime: state.arrivalTime,
    burstTime: state.burstTime,
    completionTime: state.completionTime!
  }));
  
  // Calculate averages
  const averages = calculateAverages(processResults);
  
  // Create Gantt chart
  const ganttChart = createGanttChart(ganttData);
  
  return {
    processes: processResults,
    averages,
    ganttChart
  };
}
