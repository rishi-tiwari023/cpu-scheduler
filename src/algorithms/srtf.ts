import { Process, SchedulingResult, ProcessState } from '../types';
import { 
  validateProcesses, 
  calculateProcessMetrics, 
  calculateAverages, 
  createGanttChart 
} from '../utils/calculations';

/**
 * Shortest Remaining Time First (SRTF) Scheduling Algorithm - Preemptive
 * 
 * Processes are executed in order of shortest remaining time.
 * Preemption occurs when a new process arrives with shorter remaining time.
 * 
 * @param processes - Array of processes to schedule
 * @returns Scheduling result with completion times, averages, and Gantt chart
 */
export function scheduleSRTF(processes: Process[]): SchedulingResult {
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
  let currentProcess: ProcessState | null = null;
  let processStartTime = 0;
  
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
    
    // Find process with shortest remaining time
    const shortestProcess = availableProcesses.reduce((shortest, current) => 
      current.remainingTime < shortest.remainingTime ? current : shortest
    );
    
    // Check if we need to preempt current process
    if (currentProcess && currentProcess.id !== shortestProcess.id) {
      // Preempt current process - record its execution time
      if (currentTime > processStartTime) {
        ganttData.push({
          processId: currentProcess.id,
          startTime: processStartTime,
          endTime: currentTime
        });
      }
    }
    
    // Start or continue with shortest process
    if (!currentProcess || currentProcess.id !== shortestProcess.id) {
      currentProcess = shortestProcess;
      processStartTime = currentTime;
    }
    
    // Execute for 1 time unit (or until completion)
    const executionTime = Math.min(1, currentProcess.remainingTime);
    currentTime += executionTime;
    currentProcess.remainingTime -= executionTime;
    
    // Check if process is completed
    if (currentProcess.remainingTime === 0) {
      // Record completion
      ganttData.push({
        processId: currentProcess.id,
        startTime: processStartTime,
        endTime: currentTime
      });
      
      // Update process state
      currentProcess.completionTime = currentTime;
      currentProcess.turnaroundTime = currentTime - currentProcess.arrivalTime;
      currentProcess.waitingTime = currentProcess.turnaroundTime - currentProcess.burstTime;
      
      // Mark as completed
      completedProcesses.push(currentProcess);
      currentProcess = null;
    }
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
