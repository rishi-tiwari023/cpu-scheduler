import { Process, ProcessResult, Averages, GanttEntry } from '../types';

/**
 * Calculate turnaround time for a process
 * @param completionTime - Time when process completes
 * @param arrivalTime - Time when process arrives
 * @returns Turnaround time
 */
export function calculateTurnaroundTime(completionTime: number, arrivalTime: number): number {
  return completionTime - arrivalTime;
}

/**
 * Calculate waiting time for a process
 * @param turnaroundTime - Turnaround time of the process
 * @param burstTime - Burst time of the process
 * @returns Waiting time
 */
export function calculateWaitingTime(turnaroundTime: number, burstTime: number): number {
  return turnaroundTime - burstTime;
}

/**
 * Calculate average waiting time from process results
 * @param processes - Array of process results
 * @returns Average waiting time
 */
export function calculateAverageWaitingTime(processes: ProcessResult[]): number {
  if (processes.length === 0) return 0;
  
  const totalWaitingTime = processes.reduce((sum, process) => sum + process.waitingTime, 0);
  return totalWaitingTime / processes.length;
}

/**
 * Calculate average turnaround time from process results
 * @param processes - Array of process results
 * @returns Average turnaround time
 */
export function calculateAverageTurnaroundTime(processes: ProcessResult[]): number {
  if (processes.length === 0) return 0;
  
  const totalTurnaroundTime = processes.reduce((sum, process) => sum + process.turnaroundTime, 0);
  return totalTurnaroundTime / processes.length;
}

/**
 * Calculate all metrics for a single process
 * @param process - Process with completion time
 * @returns Process result with all calculated metrics
 */
export function calculateProcessMetrics(process: Process & { completionTime: number }): ProcessResult {
  const turnaroundTime = calculateTurnaroundTime(process.completionTime, process.arrivalTime);
  const waitingTime = calculateWaitingTime(turnaroundTime, process.burstTime);
  
  return {
    id: process.id,
    arrivalTime: process.arrivalTime,
    burstTime: process.burstTime,
    completionTime: process.completionTime,
    turnaroundTime,
    waitingTime
  };
}

/**
 * Calculate averages from process results
 * @param processes - Array of process results
 * @returns Averages object
 */
export function calculateAverages(processes: ProcessResult[]): Averages {
  return {
    averageWaitingTime: calculateAverageWaitingTime(processes),
    averageTurnaroundTime: calculateAverageTurnaroundTime(processes)
  };
}

/**
 * Create Gantt chart entries from process execution timeline
 * @param ganttData - Array of process execution data
 * @returns Gantt chart entries
 */
export function createGanttChart(ganttData: Array<{ processId: number; startTime: number; endTime: number }>): GanttEntry[] {
  return ganttData.map(entry => ({
    processId: entry.processId,
    startTime: entry.startTime,
    endTime: entry.endTime
  }));
}

/**
 * Sort processes by arrival time
 * @param processes - Array of processes
 * @returns Sorted array of processes
 */
export function sortByArrivalTime(processes: Process[]): Process[] {
  return [...processes].sort((a, b) => a.arrivalTime - b.arrivalTime);
}

/**
 * Sort processes by burst time
 * @param processes - Array of processes
 * @returns Sorted array of processes
 */
export function sortByBurstTime(processes: Process[]): Process[] {
  return [...processes].sort((a, b) => a.burstTime - b.burstTime);
}

/**
 * Sort processes by priority (lower number = higher priority)
 * @param processes - Array of priority processes
 * @returns Sorted array of processes
 */
export function sortByPriority(processes: Array<Process & { priority: number }>): Array<Process & { priority: number }> {
  return [...processes].sort((a, b) => a.priority - b.priority);
}

/**
 * Find the next process to execute based on current time and available processes
 * @param processes - Array of processes
 * @param currentTime - Current simulation time
 * @returns Next process to execute or null
 */
export function findNextProcess(processes: Process[], currentTime: number): Process | null {
  const availableProcesses = processes.filter(p => p.arrivalTime <= currentTime);
  return availableProcesses.length > 0 ? availableProcesses[0]! : null;
}

/**
 * Validate process input data
 * @param processes - Array of processes to validate
 * @throws Error if validation fails
 */
export function validateProcesses(processes: Process[]): void {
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
  });
  
  // Check for duplicate process IDs
  const ids = processes.map(p => p.id);
  const uniqueIds = new Set(ids);
  if (ids.length !== uniqueIds.size) {
    throw new Error('Process IDs must be unique');
  }
}
