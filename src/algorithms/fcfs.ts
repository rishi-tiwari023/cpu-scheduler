import { Process, SchedulingResult, ProcessState } from '../types';
import { 
  validateProcesses, 
  calculateProcessMetrics, 
  calculateAverages, 
  createGanttChart,
  sortByArrivalTime 
} from '../utils/calculations';

/**
 * First Come First Served (FCFS) Scheduling Algorithm
 * 
 * Processes are executed in the order they arrive.
 * No preemption - once a process starts, it runs to completion.
 * 
 * @param processes - Array of processes to schedule
 * @returns Scheduling result with completion times, averages, and Gantt chart
 */
export function scheduleFCFS(processes: Process[]): SchedulingResult {
  // Validate input
  validateProcesses(processes);
  
  // Sort processes by arrival time
  const sortedProcesses = sortByArrivalTime(processes);
  
  // Initialize process states
  const processStates: ProcessState[] = sortedProcesses.map(process => ({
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
  
  // Execute processes in arrival order
  for (const processState of processStates) {
    // Wait for process to arrive
    if (currentTime < processState.arrivalTime) {
      currentTime = processState.arrivalTime;
    }
    
    // Record start time for Gantt chart
    const startTime = currentTime;
    
    // Execute process completely (no preemption)
    currentTime += processState.burstTime;
    
    // Record end time for Gantt chart
    const endTime = currentTime;
    
    // Update process state
    processState.completionTime = currentTime;
    processState.turnaroundTime = currentTime - processState.arrivalTime;
    processState.waitingTime = processState.turnaroundTime - processState.burstTime;
    
    // Add to Gantt chart
    ganttData.push({
      processId: processState.id,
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
