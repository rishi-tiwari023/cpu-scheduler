import { Process, SchedulingResult, ProcessState, QueueConfig } from '../types';
import { 
  validateProcesses, 
  calculateProcessMetrics, 
  calculateAverages, 
  createGanttChart 
} from '../utils/calculations';

/**
 * Multi-Level Feedback Queue (MLFQ) Scheduling Algorithm
 * 
 * Processes start in the highest priority queue and can move between queues.
 * Processes that use up their time quantum are demoted to lower priority queues.
 * Processes that don't use their full quantum are promoted to higher priority queues.
 * 
 * @param processes - Array of processes to schedule
 * @param queues - Array of queue configurations
 * @returns Scheduling result with completion times, averages, and Gantt chart
 */
export function scheduleMLFQ(processes: Process[], queues: QueueConfig[]): SchedulingResult {
  // Validate input
  validateProcesses(processes);
  
  if (!Array.isArray(queues) || queues.length === 0) {
    throw new Error('At least one queue configuration is required');
  }
  
  // Validate queue configurations
  queues.forEach((queue, index) => {
    if (!queue || typeof queue !== 'object') {
      throw new Error(`Queue at index ${index} must be an object`);
    }
    
    if (typeof queue.priority !== 'number') {
      throw new Error(`Queue at index ${index} must have a valid priority (number)`);
    }
    
    if (typeof queue.quantum !== 'number' || queue.quantum <= 0) {
      throw new Error(`Queue at index ${index} must have a valid quantum (positive number)`);
    }
    
    if (!['fcfs', 'sjf', 'rr'].includes(queue.algorithm)) {
      throw new Error(`Queue at index ${index} must have a valid algorithm (fcfs, sjf, or rr)`);
    }
  });
  
  // Sort queues by priority (lower number = higher priority)
  const sortedQueues = [...queues].sort((a, b) => a.priority - b.priority);
  
  // Initialize process states with queue assignment
  const processStates: (ProcessState & { currentQueue: number })[] = processes.map(process => ({
    id: process.id,
    arrivalTime: process.arrivalTime,
    burstTime: process.burstTime,
    remainingTime: process.burstTime,
    currentQueue: 0, // Start in highest priority queue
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
    
    // Process queues in priority order
    let processExecuted = false;
    
    for (let queueIndex = 0; queueIndex < sortedQueues.length; queueIndex++) {
      const queue = sortedQueues[queueIndex]!;
      
      // Get processes currently in this queue
      const queueProcesses = availableProcesses.filter(p => p.currentQueue === queueIndex);
      
      if (queueProcesses.length === 0) continue;
      
      // Execute based on queue algorithm
      let selectedProcess: (ProcessState & { currentQueue: number }) | null = null;
      
      switch (queue.algorithm) {
        case 'fcfs':
          // First Come First Served
          selectedProcess = queueProcesses.sort((a, b) => a.arrivalTime - b.arrivalTime)[0]!;
          break;
          
        case 'sjf':
          // Shortest Job First
          selectedProcess = queueProcesses.sort((a, b) => a.burstTime - b.burstTime)[0]!;
          break;
          
        case 'rr':
          // Round Robin - select first available process
          selectedProcess = queueProcesses[0]!;
          break;
      }
      
      if (selectedProcess) {
        // Record start time for Gantt chart
        const startTime = currentTime;
        
        // Execute process based on queue algorithm
        let executionTime: number;
        
        if (queue.algorithm === 'rr') {
          // Round Robin: execute for quantum time or until completion
          executionTime = Math.min(queue.quantum, selectedProcess.remainingTime);
        } else {
          // FCFS and SJF: execute completely (non-preemptive)
          executionTime = selectedProcess.remainingTime;
        }
        
        currentTime += executionTime;
        selectedProcess.remainingTime -= executionTime;
        
        // Record end time for Gantt chart
        const endTime = currentTime;
        
        // Add to Gantt chart
        ganttData.push({
          processId: selectedProcess.id,
          startTime,
          endTime
        });
        
        // Check if process is completed
        if (selectedProcess.remainingTime === 0) {
          // Update process state
          selectedProcess.completionTime = currentTime;
          selectedProcess.turnaroundTime = currentTime - selectedProcess.arrivalTime;
          selectedProcess.waitingTime = selectedProcess.turnaroundTime - selectedProcess.burstTime;
          
          // Mark as completed
          completedProcesses.push(selectedProcess);
        } else {
          // Process not completed, handle queue movement
          if (queue.algorithm === 'rr') {
            // Round Robin: demote to next lower priority queue
            if (queueIndex < sortedQueues.length - 1) {
              selectedProcess.currentQueue = queueIndex + 1;
            }
          }
          // For FCFS and SJF, process should complete in one go, so this shouldn't happen
        }
        
        processExecuted = true;
        break; // Exit queue loop after executing one process
      }
    }
    
    if (!processExecuted) {
      // No process could be executed, advance time
      const nextArrival = Math.min(
        ...processStates
          .filter(p => !completedProcesses.includes(p))
          .map(p => p.arrivalTime)
      );
      currentTime = nextArrival;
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
