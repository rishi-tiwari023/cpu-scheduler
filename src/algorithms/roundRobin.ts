import { Process, SchedulingResult, ProcessState } from '../types';
import { 
  validateProcesses, 
  calculateProcessMetrics, 
  calculateAverages, 
  createGanttChart 
} from '../utils/calculations';

/**
 * Round Robin (RR) Scheduling Algorithm
 * 
 * Processes are executed in a circular manner with a fixed time quantum.
 * Each process gets a time slice, then moves to the back of the queue.
 * 
 * @param processes - Array of processes to schedule
 * @param quantum - Time quantum for each process
 * @returns Scheduling result with completion times, averages, and Gantt chart
 */
export function scheduleRoundRobin(processes: Process[], quantum: number): SchedulingResult {
  // Validate input
  validateProcesses(processes);
  
  if (quantum <= 0) {
    throw new Error('Quantum must be a positive number');
  }
  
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
  const readyQueue: ProcessState[] = [];
  const completedProcesses: ProcessState[] = [];
  
  // Sort processes by arrival time for initial queue population
  const sortedProcesses = [...processStates].sort((a, b) => a.arrivalTime - b.arrivalTime);
  
  // Continue until all processes are completed
  while (completedProcesses.length < processStates.length) {
    // Add newly arrived processes to ready queue
    const newProcesses = sortedProcesses.filter(p => 
      p.arrivalTime <= currentTime && 
      !completedProcesses.includes(p) && 
      !readyQueue.includes(p)
    );
    readyQueue.push(...newProcesses);
    
    if (readyQueue.length === 0) {
      // No processes ready, advance time to next arrival
      const nextArrival = Math.min(
        ...sortedProcesses
          .filter(p => !completedProcesses.includes(p))
          .map(p => p.arrivalTime)
      );
      currentTime = nextArrival;
      continue;
    }
    
    // Get next process from ready queue
    const currentProcess = readyQueue.shift()!;
    
    // Record start time for Gantt chart
    const startTime = currentTime;
    
    // Execute process for quantum time or until completion
    const executionTime = Math.min(quantum, currentProcess.remainingTime);
    currentTime += executionTime;
    currentProcess.remainingTime -= executionTime;
    
    // Record end time for Gantt chart
    const endTime = currentTime;
    
    // Add to Gantt chart
    ganttData.push({
      processId: currentProcess.id,
      startTime,
      endTime
    });
    
    // Check if process is completed
    if (currentProcess.remainingTime === 0) {
      // Update process state
      currentProcess.completionTime = currentTime;
      currentProcess.turnaroundTime = currentTime - currentProcess.arrivalTime;
      currentProcess.waitingTime = currentProcess.turnaroundTime - currentProcess.burstTime;
      
      // Mark as completed
      completedProcesses.push(currentProcess);
    } else {
      // Process not completed, add back to ready queue
      readyQueue.push(currentProcess);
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
