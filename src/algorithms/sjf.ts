import { Process, SchedulingResult, ProcessState } from '../types';
import { 
  validateProcesses, 
  calculateProcessMetrics, 
  calculateAverages, 
  createGanttChart
} from '../utils/calculations';

/**
 * Shortest Job First (SJF) Scheduling Algorithm - Non-preemptive
 * 
 * Processes are executed in order of shortest burst time.
 * Once a process starts, it runs to completion (non-preemptive).
 * 
 * @param processes - Array of processes to schedule
 * @returns Scheduling result with completion times, averages, and Gantt chart
 */
export function scheduleSJF(processes: Process[]): SchedulingResult {
  // Validate input
  validateProcesses(processes);
  
  // Initialize process states
  const processStates: ProcessState[] = processes.map(process => ({
    id: process.id,
    arrivalTime: process.arrivalTime,
    burstTime: process.burstTime,
    remainingTime: process.burstTime,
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
      .filter(p => p.arrivalTime <= currentTime && !completedProcesses.includes(p))
      .sort((a, b) => a.burstTime - b.burstTime); // Sort by burst time (SJF)
    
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
    
    // Select the process with shortest burst time
    const selectedProcess = availableProcesses[0]!;
    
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
